const CategorieModel = require('../models/categorie.model');

const CategorieController = {
  getAll: async (req, res, next) => {
    try {
      const categories = await CategorieModel.getAll();
      res.json({ success: true, data: categories });
    } catch (err) {
      next(err);
    }
  },

  create: async (req, res, next) => {
    try {
      const slug = req.body.nom
        .toLowerCase()
        .replace(/\s+/g, '-')
        .replace(/[^a-z0-9-]/g, '');
      const id = await CategorieModel.create({ nom: req.body.nom, slug });
      res.status(201).json({ success: true, message: 'Categorie creee', id });
    } catch (err) {
      next(err);
    }
  },
};

module.exports = CategorieController;