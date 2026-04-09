const ArticleModel = require('../models/article.model');
const CommentaireModel = require('../models/commentaire.model');

function slugify(value) {
  return String(value || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

const ArticleController = {
  getAll: async (req, res, next) => {
    try {
      const articles = await ArticleModel.getAll();
      const articleIds = articles.map((article) => article.id);
      const commentaires = await CommentaireModel.getByArticleIds(articleIds);

      const commentsByArticleId = new Map();
      for (const commentaire of commentaires) {
        const existing = commentsByArticleId.get(commentaire.article_id) || [];
        existing.push(commentaire);
        commentsByArticleId.set(commentaire.article_id, existing);
      }

      const articlesWithComments = articles.map((article) => ({
        ...article,
        comments: commentsByArticleId.get(article.id) || [],
      }));

      res.json({ success: true, data: articlesWithComments });
    } catch (err) {
      next(err);
    }
  },

  getById: async (req, res, next) => {
    try {
      const article = await ArticleModel.getById(req.params.id);
      if (!article) {
        return res.status(404).json({ success: false, message: 'Article non trouve' });
      }

      const commentaires = await CommentaireModel.getByArticleId(req.params.id);
      return res.json({
        success: true,
        data: {
          ...article,
          comments: commentaires,
        },
      });
    } catch (err) {
      return next(err);
    }
  },

  create: async (req, res, next) => {
    try {
      const slug = req.body.slug || slugify(req.body.titre);
      const id = await ArticleModel.create({ ...req.body, slug });
      return res.status(201).json({ success: true, message: 'Article cree', id });
    } catch (err) {
      return next(err);
    }
  },

  update: async (req, res, next) => {
    try {
      await ArticleModel.update(req.params.id, req.body);
      return res.json({ success: true, message: 'Article mis a jour' });
    } catch (err) {
      return next(err);
    }
  },

  delete: async (req, res, next) => {
    try {
      await ArticleModel.delete(req.params.id);
      return res.json({ success: true, message: 'Article supprime' });
    } catch (err) {
      return next(err);
    }
  },
};

module.exports = ArticleController;