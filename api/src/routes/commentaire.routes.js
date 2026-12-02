const router = require('express').Router();
const CommentaireController = require('../controllers/commentaire.controller');
const auth = require('../middleware/auth.middleware');

router.get('/:article_id', CommentaireController.getByArticle);
router.post('/', auth, CommentaireController.create);

module.exports = router;