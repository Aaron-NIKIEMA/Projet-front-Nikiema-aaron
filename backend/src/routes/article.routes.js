const router = require('express').Router();
const ArticleController = require('../controllers/article.controller');
const auth = require('../middleware/auth.middleware');

router.get('/', ArticleController.getAll);
router.get('/:id', ArticleController.getById);
router.post('/', auth, ArticleController.create);
router.put('/:id', auth, ArticleController.update);
router.delete('/:id', auth, ArticleController.delete);

module.exports = router;