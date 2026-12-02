-- Initial schema for the personal briefing application.
-- Run once against a new MySQL 8.0.16+ database. The legacy `geopolitica`
-- database and its academic tables are intentionally left untouched.
-- Raw article bodies must be assigned expire_at = collecte_at + 7 days;
-- a scheduled worker job is responsible for deleting expired rows.
-- Store SHA-256 digests as 32 raw bytes in *_sha256 columns. Store timestamps
-- in UTC; date_brief is the user's local calendar date. The daily LLM budget
-- remains runtime configuration and is deliberately not hard-coded here.

CREATE DATABASE IF NOT EXISTS geopolitica_veille
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE geopolitica_veille;

CREATE TABLE utilisateur (
  id TINYINT UNSIGNED NOT NULL DEFAULT 1,
  nom VARCHAR(120) NOT NULL,
  email VARCHAR(254) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  updated_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3)
    ON UPDATE CURRENT_TIMESTAMP(3),
  PRIMARY KEY (id),
  UNIQUE KEY uq_utilisateur_email (email),
  CONSTRAINT chk_utilisateur_singleton CHECK (id = 1)
) ENGINE=InnoDB;

CREATE TABLE preferences_utilisateur (
  utilisateur_id TINYINT UNSIGNED NOT NULL,
  timezone VARCHAR(64) NOT NULL DEFAULT 'UTC',
  heure_brief TIME NULL,
  telegram_chat_id VARCHAR(64) NULL,
  telegram_active TINYINT(1) NOT NULL DEFAULT 0,
  created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  updated_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3)
    ON UPDATE CURRENT_TIMESTAMP(3),
  PRIMARY KEY (utilisateur_id),
  CONSTRAINT fk_preferences_utilisateur
    FOREIGN KEY (utilisateur_id) REFERENCES utilisateur(id)
    ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE categories (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  nom VARCHAR(100) NOT NULL,
  slug VARCHAR(120) NOT NULL,
  description VARCHAR(500) NULL,
  ordre SMALLINT UNSIGNED NOT NULL DEFAULT 0,
  active TINYINT(1) NOT NULL DEFAULT 1,
  created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  updated_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3)
    ON UPDATE CURRENT_TIMESTAMP(3),
  PRIMARY KEY (id),
  UNIQUE KEY uq_categories_slug (slug),
  KEY idx_categories_active_ordre (active, ordre)
) ENGINE=InnoDB;

CREATE TABLE regions (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  nom VARCHAR(120) NOT NULL,
  slug VARCHAR(140) NOT NULL,
  type ENUM(
    'monde',
    'continent',
    'sous_region',
    'pays',
    'organisation',
    'autre'
  ) NOT NULL,
  code_pays CHAR(2) NULL,
  parent_id BIGINT UNSIGNED NULL,
  created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  updated_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3)
    ON UPDATE CURRENT_TIMESTAMP(3),
  PRIMARY KEY (id),
  UNIQUE KEY uq_regions_slug (slug),
  KEY idx_regions_parent (parent_id),
  KEY idx_regions_code_pays (code_pays),
  CONSTRAINT fk_regions_parent
    FOREIGN KEY (parent_id) REFERENCES regions(id)
    ON DELETE SET NULL
) ENGINE=InnoDB;

-- Allows groupings such as AES to contain member countries without treating
-- the organization as a country or duplicating the country-region hierarchy.
CREATE TABLE region_membres (
  region_id BIGINT UNSIGNED NOT NULL,
  membre_region_id BIGINT UNSIGNED NOT NULL,
  PRIMARY KEY (region_id, membre_region_id),
  CONSTRAINT chk_region_membre_different CHECK (region_id <> membre_region_id),
  CONSTRAINT fk_region_membres_region
    FOREIGN KEY (region_id) REFERENCES regions(id)
    ON DELETE CASCADE,
  CONSTRAINT fk_region_membres_membre
    FOREIGN KEY (membre_region_id) REFERENCES regions(id)
    ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE sources (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  nom VARCHAR(180) NOT NULL,
  type ENUM('rss', 'html') NOT NULL,
  site_url VARCHAR(2048) NOT NULL,
  feed_url VARCHAR(2048) NULL,
  langue VARCHAR(16) NOT NULL,
  code_pays CHAR(2) NULL,
  orientation_editoriale VARCHAR(120) NOT NULL DEFAULT 'non évaluée',
  notes_editoriales TEXT NULL,
  fiabilite_flux ENUM('haute', 'moyenne', 'faible', 'inconnue')
    NOT NULL DEFAULT 'inconnue',
  active TINYINT(1) NOT NULL DEFAULT 1,
  derniere_collecte_at DATETIME(3) NULL,
  created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  updated_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3)
    ON UPDATE CURRENT_TIMESTAMP(3),
  PRIMARY KEY (id),
  KEY idx_sources_active_type (active, type),
  KEY idx_sources_code_pays (code_pays)
) ENGINE=InnoDB;

CREATE TABLE articles_bruts (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  source_id BIGINT UNSIGNED NOT NULL,
  url_originale VARCHAR(2048) NOT NULL,
  url_canonique VARCHAR(2048) NOT NULL,
  url_canonique_sha256 BINARY(32) NOT NULL,
  titre VARCHAR(500) NOT NULL,
  texte_original MEDIUMTEXT NOT NULL,
  langue VARCHAR(16) NULL,
  publie_at DATETIME(3) NULL,
  collecte_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  expire_at DATETIME(3) NOT NULL,
  contenu_sha256 BINARY(32) NULL,
  statut ENUM('collecte', 'traite', 'doublon', 'echec', 'expire')
    NOT NULL DEFAULT 'collecte',
  doublon_de_id BIGINT UNSIGNED NULL,
  created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (id),
  UNIQUE KEY uq_article_brut_source_url (source_id, url_canonique_sha256),
  KEY idx_articles_bruts_url_sha256 (url_canonique_sha256),
  KEY idx_articles_bruts_expiration (expire_at),
  KEY idx_articles_bruts_statut_collecte (statut, collecte_at),
  KEY idx_articles_bruts_contenu_sha256 (contenu_sha256),
  KEY idx_articles_bruts_publication (publie_at),
  CONSTRAINT fk_articles_bruts_source
    FOREIGN KEY (source_id) REFERENCES sources(id)
    ON DELETE RESTRICT,
  CONSTRAINT fk_articles_bruts_doublon
    FOREIGN KEY (doublon_de_id) REFERENCES articles_bruts(id)
    ON DELETE SET NULL
) ENGINE=InnoDB;

CREATE TABLE articles (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  slug VARCHAR(220) NOT NULL,
  titre VARCHAR(500) NOT NULL,
  extrait VARCHAR(700) NULL,
  contenu MEDIUMTEXT NOT NULL,
  categorie_id BIGINT UNSIGNED NOT NULL,
  region_id BIGINT UNSIGNED NULL,
  importance_score DECIMAL(5,2) NOT NULL DEFAULT 0.00,
  statut ENUM('brouillon', 'publie', 'archive') NOT NULL DEFAULT 'brouillon',
  modele_llm VARCHAR(120) NULL,
  version_prompt VARCHAR(80) NULL,
  genere_at DATETIME(3) NULL,
  publie_at DATETIME(3) NULL,
  created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  updated_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3)
    ON UPDATE CURRENT_TIMESTAMP(3),
  PRIMARY KEY (id),
  UNIQUE KEY uq_articles_slug (slug),
  KEY idx_articles_statut_publication (statut, publie_at),
  KEY idx_articles_importance (importance_score),
  KEY idx_articles_categorie_publication (categorie_id, statut, publie_at),
  KEY idx_articles_region_publication (region_id, statut, publie_at),
  CONSTRAINT chk_articles_importance CHECK (importance_score BETWEEN 0 AND 100),
  CONSTRAINT fk_articles_categorie
    FOREIGN KEY (categorie_id) REFERENCES categories(id)
    ON DELETE RESTRICT,
  CONSTRAINT fk_articles_region
    FOREIGN KEY (region_id) REFERENCES regions(id)
    ON DELETE SET NULL
) ENGINE=InnoDB;

-- Citation metadata remains after the seven-day raw-text retention window.
CREATE TABLE articles_sources (
  article_id BIGINT UNSIGNED NOT NULL,
  source_id BIGINT UNSIGNED NOT NULL,
  article_brut_id BIGINT UNSIGNED NULL,
  url_source VARCHAR(2048) NOT NULL,
  url_source_sha256 BINARY(32) NOT NULL,
  titre_source VARCHAR(500) NOT NULL,
  source_publie_at DATETIME(3) NULL,
  ordre_citation SMALLINT UNSIGNED NOT NULL DEFAULT 1,
  note_attribution VARCHAR(500) NULL,
  created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (article_id, source_id, url_source_sha256),
  KEY idx_articles_sources_source_date (source_id, source_publie_at),
  KEY idx_articles_sources_brut (article_brut_id),
  CONSTRAINT fk_articles_sources_article
    FOREIGN KEY (article_id) REFERENCES articles(id)
    ON DELETE CASCADE,
  CONSTRAINT fk_articles_sources_source
    FOREIGN KEY (source_id) REFERENCES sources(id)
    ON DELETE RESTRICT,
  CONSTRAINT fk_articles_sources_brut
    FOREIGN KEY (article_brut_id) REFERENCES articles_bruts(id)
    ON DELETE SET NULL
) ENGINE=InnoDB;

CREATE TABLE histoires (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  slug VARCHAR(220) NOT NULL,
  titre VARCHAR(500) NOT NULL,
  resume MEDIUMTEXT NULL,
  statut ENUM('active', 'resolue', 'archivee') NOT NULL DEFAULT 'active',
  premiere_mention_at DATETIME(3) NULL,
  derniere_maj_at DATETIME(3) NULL,
  created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  updated_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3)
    ON UPDATE CURRENT_TIMESTAMP(3),
  PRIMARY KEY (id),
  UNIQUE KEY uq_histoires_slug (slug),
  KEY idx_histoires_statut_activite (statut, derniere_maj_at)
) ENGINE=InnoDB;

CREATE TABLE histoire_articles (
  histoire_id BIGINT UNSIGNED NOT NULL,
  article_id BIGINT UNSIGNED NOT NULL,
  ordre SMALLINT UNSIGNED NOT NULL DEFAULT 1,
  associe_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (histoire_id, article_id),
  UNIQUE KEY uq_histoire_articles_ordre (histoire_id, ordre),
  KEY idx_histoire_articles_article (article_id),
  CONSTRAINT fk_histoire_articles_histoire
    FOREIGN KEY (histoire_id) REFERENCES histoires(id)
    ON DELETE CASCADE,
  CONSTRAINT fk_histoire_articles_article
    FOREIGN KEY (article_id) REFERENCES articles(id)
    ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE images (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  article_id BIGINT UNSIGNED NOT NULL,
  origine ENUM('wikimedia', 'carte_generee', 'typographique', 'aucune')
    NOT NULL,
  url_image VARCHAR(2048) NULL,
  texte_alternatif VARCHAR(500) NULL,
  credit VARCHAR(300) NULL,
  licence VARCHAR(160) NULL,
  url_source VARCHAR(2048) NULL,
  created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  updated_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3)
    ON UPDATE CURRENT_TIMESTAMP(3),
  PRIMARY KEY (id),
  UNIQUE KEY uq_images_article (article_id),
  CONSTRAINT chk_images_url_selon_origine CHECK (
    (origine IN ('wikimedia', 'carte_generee') AND url_image IS NOT NULL)
    OR origine IN ('typographique', 'aucune')
  ),
  CONSTRAINT fk_images_article
    FOREIGN KEY (article_id) REFERENCES articles(id)
    ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE briefs_journaliers (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  date_brief DATE NOT NULL,
  statut ENUM('construction', 'pret', 'publie', 'echec')
    NOT NULL DEFAULT 'construction',
  genere_at DATETIME(3) NULL,
  publie_at DATETIME(3) NULL,
  created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  updated_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3)
    ON UPDATE CURRENT_TIMESTAMP(3),
  PRIMARY KEY (id),
  UNIQUE KEY uq_briefs_journaliers_date (date_brief),
  KEY idx_briefs_journaliers_statut_date (statut, date_brief)
) ENGINE=InnoDB;

CREATE TABLE brief_articles (
  brief_id BIGINT UNSIGNED NOT NULL,
  article_id BIGINT UNSIGNED NOT NULL,
  ordre SMALLINT UNSIGNED NOT NULL,
  PRIMARY KEY (brief_id, article_id),
  UNIQUE KEY uq_brief_articles_ordre (brief_id, ordre),
  CONSTRAINT fk_brief_articles_brief
    FOREIGN KEY (brief_id) REFERENCES briefs_journaliers(id)
    ON DELETE CASCADE,
  CONSTRAINT fk_brief_articles_article
    FOREIGN KEY (article_id) REFERENCES articles(id)
    ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE envois_telegram (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  brief_id BIGINT UNSIGNED NOT NULL,
  numero_tentative SMALLINT UNSIGNED NOT NULL,
  statut ENUM('en_file', 'en_cours', 'envoye', 'echec')
    NOT NULL DEFAULT 'en_file',
  telegram_message_id VARCHAR(128) NULL,
  debute_at DATETIME(3) NULL,
  envoye_at DATETIME(3) NULL,
  erreur TEXT NULL,
  created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  updated_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3)
    ON UPDATE CURRENT_TIMESTAMP(3),
  PRIMARY KEY (id),
  UNIQUE KEY uq_envois_telegram_tentative (brief_id, numero_tentative),
  KEY idx_envois_telegram_statut_date (statut, created_at),
  CONSTRAINT fk_envois_telegram_brief
    FOREIGN KEY (brief_id) REFERENCES briefs_journaliers(id)
    ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE journal_cout_llm (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  fournisseur VARCHAR(80) NOT NULL,
  modele VARCHAR(120) NOT NULL,
  operation VARCHAR(80) NOT NULL,
  requete_id VARCHAR(160) NULL,
  tokens_entree INT UNSIGNED NULL,
  tokens_sortie INT UNSIGNED NULL,
  cout DECIMAL(12,6) NOT NULL DEFAULT 0.000000,
  devise CHAR(3) NOT NULL DEFAULT 'USD',
  statut ENUM('reussi', 'echec', 'bloque_budget') NOT NULL,
  created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (id),
  UNIQUE KEY uq_journal_cout_requete (requete_id),
  KEY idx_journal_cout_date_statut (created_at, statut),
  CONSTRAINT chk_journal_cout_non_negatif CHECK (cout >= 0)
) ENGINE=InnoDB;

INSERT INTO categories (nom, slug, ordre) VALUES
  ('Défense', 'defense', 1),
  ('Diplomatie', 'diplomatie', 2),
  ('Économie', 'economie', 3),
  ('Ressources', 'ressources', 4),
  ('Sécurité', 'securite', 5),
  ('Humanitaire', 'humanitaire', 6)
ON DUPLICATE KEY UPDATE
  nom = VALUES(nom),
  ordre = VALUES(ordre),
  active = 1;

INSERT INTO regions (nom, slug, type) VALUES
  ('Monde', 'monde', 'monde'),
  ('Afrique', 'afrique', 'continent'),
  ('Sahel', 'sahel', 'sous_region'),
  ('Confédération des États du Sahel', 'aes', 'organisation'),
  ('Burkina Faso', 'burkina-faso', 'pays'),
  ('Mali', 'mali', 'pays'),
  ('Niger', 'niger', 'pays'),
  ('Europe', 'europe', 'continent'),
  ('Asie', 'asie', 'continent'),
  ('Asie-Pacifique', 'asie-pacifique', 'sous_region'),
  ('Amériques', 'ameriques', 'continent'),
  ('Moyen-Orient', 'moyen-orient', 'sous_region')
ON DUPLICATE KEY UPDATE
  nom = VALUES(nom),
  type = VALUES(type);

UPDATE regions AS enfant
JOIN regions AS parent ON parent.slug = 'monde'
SET enfant.parent_id = parent.id
WHERE enfant.slug IN ('afrique', 'europe', 'asie', 'ameriques');

UPDATE regions AS enfant
JOIN regions AS parent ON parent.slug = 'afrique'
SET enfant.parent_id = parent.id
WHERE enfant.slug IN ('sahel', 'aes');

UPDATE regions AS enfant
JOIN regions AS parent ON parent.slug = 'sahel'
SET enfant.parent_id = parent.id
WHERE enfant.slug IN ('burkina-faso', 'mali', 'niger');

UPDATE regions AS enfant
JOIN regions AS parent ON parent.slug = 'asie'
SET enfant.parent_id = parent.id
WHERE enfant.slug IN ('asie-pacifique', 'moyen-orient');

INSERT INTO region_membres (region_id, membre_region_id)
SELECT groupe.id, membre.id
FROM regions AS groupe
JOIN regions AS membre
  ON membre.slug IN ('burkina-faso', 'mali', 'niger')
WHERE groupe.slug = 'aes'
  AND NOT EXISTS (
    SELECT 1
    FROM region_membres AS existant
    WHERE existant.region_id = groupe.id
      AND existant.membre_region_id = membre.id
  );
