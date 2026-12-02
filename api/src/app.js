const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/auth.routes');
const articleRoutes = require('./routes/article.routes');
const categorieRoutes = require('./routes/categorie.routes');
const commentaireRoutes = require('./routes/commentaire.routes');
const errorMiddleware = require('./middleware/error.middleware');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/articles', articleRoutes);
app.use('/api/categories', categorieRoutes);
app.use('/api/commentaires', commentaireRoutes);

app.use(errorMiddleware);

module.exports = app;