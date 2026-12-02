const db = require('../config/db');

const UserModel = {
  findByEmail: async (email) => {
    const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    return rows[0];
  },

  create: async (data) => {
    const { nom, email, password, role } = data;
    const [result] = await db.query(
      'INSERT INTO users (nom, email, password, role) VALUES (?, ?, ?, ?)',
      [nom, email, password, role || 'lecteur']
    );
    return result.insertId;
  },
};

module.exports = UserModel;