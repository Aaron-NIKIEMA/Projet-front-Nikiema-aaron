const db = require('../config/db');

const ArticleModel = {
  getAll: async () => {
    const [rows] = await db.query(
      'SELECT a.*, c.nom AS categorie_nom FROM articles a JOIN categories c ON a.categorie_id = c.id ORDER BY a.created_at DESC'
    );
    return rows;
  },

  getById: async (id) => {
    const [rows] = await db.query(
      'SELECT a.*, c.nom AS categorie_nom FROM articles a JOIN categories c ON a.categorie_id = c.id WHERE a.id = ?',
      [id]
    );
    return rows[0];
  },

  create: async (data) => {
    const {
      titre,
      sous_titre,
      extrait,
      auteur,
      contenu,
      image_url,
      region,
      categorie_id,
      slug,
      featured,
      statut,
    } = data;
    const [result] = await db.query(
      'INSERT INTO articles (titre, sous_titre, extrait, auteur, contenu, image_url, region, categorie_id, slug, featured, statut) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [
        titre,
        sous_titre || null,
        extrait,
        auteur,
        contenu,
        image_url || null,
        region || 'Monde',
        categorie_id,
        slug,
        featured ? 1 : 0,
        statut || 'publie',
      ]
    );
    return result.insertId;
  },

  update: async (id, data) => {
    const {
      titre,
      sous_titre,
      extrait,
      auteur,
      contenu,
      image_url,
      region,
      categorie_id,
      featured,
      statut,
    } = data;
    await db.query(
      'UPDATE articles SET titre=?, sous_titre=?, extrait=?, auteur=?, contenu=?, image_url=?, region=?, categorie_id=?, featured=?, statut=? WHERE id=?',
      [
        titre,
        sous_titre || null,
        extrait,
        auteur,
        contenu,
        image_url || null,
        region || 'Monde',
        categorie_id,
        featured ? 1 : 0,
        statut,
        id,
      ]
    );
  },

  delete: async (id) => {
    await db.query('DELETE FROM articles WHERE id=?', [id]);
  },
};

module.exports = ArticleModel;