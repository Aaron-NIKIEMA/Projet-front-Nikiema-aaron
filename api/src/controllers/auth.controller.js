const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const UserModel = require('../models/user.model');

const AuthController = {
  register: async (req, res, next) => {
    try {
      const { nom, email, password, role } = req.body;
      const existingUser = await UserModel.findByEmail(email);

      if (existingUser) {
        return res.status(409).json({ success: false, message: 'Email deja utilise' });
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      const userId = await UserModel.create({
        nom,
        email,
        password: hashedPassword,
        role,
      });

      const token = jwt.sign(
        { id: userId, email, role: role || 'lecteur' },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN }
      );

      return res.status(201).json({
        success: true,
        message: 'Inscription reussie',
        token,
        user: {
          id: userId,
          nom,
          email,
          role: role || 'lecteur',
        },
      });
    } catch (err) {
      return next(err);
    }
  },

  login: async (req, res, next) => {
    try {
      const { email, password } = req.body;
      const user = await UserModel.findByEmail(email);

      if (!user) {
        return res.status(401).json({ success: false, message: 'Identifiants invalides' });
      }

      const isValid = await bcrypt.compare(password, user.password);
      if (!isValid) {
        return res.status(401).json({ success: false, message: 'Identifiants invalides' });
      }

      const token = jwt.sign(
        { id: user.id, email: user.email, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN }
      );

      return res.json({
        success: true,
        message: 'Connexion reussie',
        token,
        user: {
          id: user.id,
          nom: user.nom,
          email: user.email,
          role: user.role,
        },
      });
    } catch (err) {
      return next(err);
    }
  },
};

module.exports = AuthController;