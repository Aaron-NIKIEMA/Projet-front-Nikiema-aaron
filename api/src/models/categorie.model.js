const db = require('../config/db');

const CategorieModel = {
  getAll: async () => {
    const [rows] = await db.query('SELECT * FROM categories ORDER BY nom ASC');
    return rows;
  },

  create: async (data) => {
    const { nom, slug } = data;
    const [result] = await db.query('INSERT INTO categories (nom, slug) VALUES (?, ?)', [nom, slug]);
    return result.insertId;
  },
};

module.exports = CategorieModel;