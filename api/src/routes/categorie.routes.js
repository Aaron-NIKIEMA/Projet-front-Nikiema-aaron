const router = require('express').Router();
const CategorieController = require('../controllers/categorie.controller');
const auth = require('../middleware/auth.middleware');

router.get('/', CategorieController.getAll);
router.post('/', auth, CategorieController.create);

module.exports = router;