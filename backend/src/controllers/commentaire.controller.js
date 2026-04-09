const CommentaireModel = require('../models/commentaire.model');

const CommentaireController = {
  getByArticle: async (req, res, next) => {
    try {
      const commentaires = await CommentaireModel.getByArticleId(req.params.article_id);
      res.json({ success: true, data: commentaires });
    } catch (err) {
      next(err);
    }
  },

  create: async (req, res, next) => {
    try {
      const id = await CommentaireModel.create(req.body);
      res.status(201).json({ success: true, message: 'Commentaire cree', id });
    } catch (err) {
      next(err);
    }
  },
};

module.exports = CommentaireController;