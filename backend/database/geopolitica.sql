CREATE DATABASE IF NOT EXISTS geopolitica;
USE geopolitica;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('lecteur', 'auteur') DEFAULT 'lecteur',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(100) NOT NULL,
  slug VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE articles (
  id INT AUTO_INCREMENT PRIMARY KEY,
  titre VARCHAR(255) NOT NULL,
  sous_titre VARCHAR(255) NULL,
  extrait TEXT NOT NULL,
  auteur VARCHAR(100) NOT NULL,
  contenu TEXT NOT NULL,
  image_url VARCHAR(500) NULL,
  region VARCHAR(100) NOT NULL DEFAULT 'Monde',
  categorie_id INT NOT NULL,
  slug VARCHAR(255) NOT NULL UNIQUE,
  featured TINYINT(1) NOT NULL DEFAULT 0,
  statut ENUM('publie', 'brouillon') DEFAULT 'publie',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (categorie_id) REFERENCES categories(id) ON DELETE CASCADE
);

ALTER TABLE articles ADD COLUMN IF NOT EXISTS sous_titre VARCHAR(255) NULL AFTER titre;
ALTER TABLE articles ADD COLUMN IF NOT EXISTS extrait TEXT NULL AFTER sous_titre;
ALTER TABLE articles ADD COLUMN IF NOT EXISTS image_url VARCHAR(500) NULL AFTER contenu;
ALTER TABLE articles ADD COLUMN IF NOT EXISTS region VARCHAR(100) NOT NULL DEFAULT 'Monde' AFTER image_url;
ALTER TABLE articles ADD COLUMN IF NOT EXISTS featured TINYINT(1) NOT NULL DEFAULT 0 AFTER slug;

UPDATE articles
SET extrait = LEFT(contenu, 180)
WHERE extrait IS NULL;

CREATE TABLE comments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  auteur VARCHAR(100) NOT NULL,
  contenu TEXT NOT NULL,
  article_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (article_id) REFERENCES articles(id) ON DELETE CASCADE
);

INSERT INTO categories (nom, slug) VALUES
('Defense', 'defense'),
('Diplomatie', 'diplomatie'),
('Economie', 'economie'),
('Ressources', 'ressources'),
('Securite', 'securite');

INSERT INTO users (nom, email, password, role) VALUES
('Loris', 'loris@geopolitica.com', '$2b$10$g1GV0KZBjDwLAd7aebRbq.aPtPTwCaEigQUbWubiOOPCP1P1qfNOe', 'lecteur'),
('Amine', 'Amine@geopolitica.com', '$2b$10$1ALg43yOXesTLQqJFe86N.pe/LOQHuENybfBg5asXpzbKN9Czs9AW', 'auteur');

INSERT INTO articles (titre, sous_titre, extrait, auteur, contenu, image_url, region, categorie_id, slug, featured, statut) VALUES
('Nouvelles tensions en mer Noire', 'Escalade navale et jeux d''alliances', 'Analyse des mouvements strategiques en mer Noire et de leurs implications regionales.', 'Auteur Demo', 'Analyse des mouvements strategiques en mer Noire et de leurs implications regionales.', 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e', 'Europe', 1, 'nouvelles-tensions-en-mer-noire', 1, 'publie'),
('Sommet regional sur la cooperation', 'Nouvel agenda diplomatique', 'Les Etats de la region renforcent leur agenda diplomatique autour de la securite commune.', 'Auteur Demo', 'Les Etats de la region renforcent leur agenda diplomatique autour de la securite commune.', 'https://images.unsplash.com/photo-1451187580459-43490279c0fa', 'Moyen-Orient', 2, 'sommet-regional-sur-la-cooperation', 0, 'publie'),
('Inflation mondiale et chaines logistiques', 'Pressions sur les economies emergentes', 'La hausse des prix des matieres premieres impacte les economies emergentes.', 'Auteur Demo', 'La hausse des prix des matieres premieres impacte les economies emergentes.', 'https://images.unsplash.com/photo-1559526324-593bc073d938', 'Afrique', 3, 'inflation-mondiale-et-chaines-logistiques', 0, 'publie'),
('Gaz strategique et souverainete energetique', 'Vers de nouvelles dependances', 'Les politiques publiques evoluent pour mieux securiser les approvisionnements.', 'Auteur Demo', 'Les politiques publiques evoluent pour mieux securiser les approvisionnements.', 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e', 'Ameriques', 4, 'gaz-strategique-et-souverainete-energetique', 0, 'brouillon');

INSERT INTO comments (auteur, contenu, article_id) VALUES
('Loris', 'Article tres clair, merci pour cette synthese.', 1),
('Nadia K.', 'Le volet economique merite aussi un suivi sur le long terme.', 3),
('Samuel T.', 'Bonne perspective sur les enjeux de cooperation regionale.', 2);