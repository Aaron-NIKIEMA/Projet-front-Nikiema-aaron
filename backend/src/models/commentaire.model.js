const db = require('../config/db');

const CommentaireModel = {
  getByArticleId: async (article_id) => {
    const [rows] = await db.query(
      'SELECT * FROM comments WHERE article_id = ? ORDER BY created_at DESC',
      [article_id]
    );
    return rows;
  },

  getByArticleIds: async (articleIds) => {
    if (!articleIds || articleIds.length === 0) {
      return [];
    }

    const placeholders = articleIds.map(() => '?').join(',');
    const [rows] = await db.query(
      `SELECT * FROM comments WHERE article_id IN (${placeholders}) ORDER BY created_at DESC`,
      articleIds
    );
    return rows;
  },

  create: async (data) => {
    const { auteur, contenu, article_id } = data;
    const [result] = await db.query(
      'INSERT INTO comments (auteur, contenu, article_id) VALUES (?, ?, ?)',
      [auteur, contenu, article_id]
    );
    return result.insertId;
  },
};

module.exports = CommentaireModel;