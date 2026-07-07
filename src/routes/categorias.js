const express = require('express');
const {
  listCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
} = require('../controllers/category');
const { authenticateToken } = require('../middlewares/auth');

// Router agrupa todas as rotas de categorias.
const router = express.Router();

// Aplica autenticacao a todas as rotas abaixo.
router.use(authenticateToken);

// GET /categories: lista todas as categorias.
router.get('/', listCategories);
// GET /categories/:id: busca uma categoria pelo id.
router.get('/:id', getCategoryById);
// POST /categories: cria uma nova categoria.
router.post('/', createCategory);
// PUT /categories/:id: atualiza uma categoria existente.
router.put('/:id', updateCategory);
// DELETE /categories/:id: remove uma categoria.
router.delete('/:id', deleteCategory);

// Exporta o router para ser usado no app.js.
module.exports = router;
