const express = require('express');
const {
  listExpenses,
  getExpenseById,
  createExpense,
  updateExpense,
  deleteExpense,
} = require('../controllers/expense');
const { authenticateToken } = require('../middlewares/auth');

// Router agrupa todas as rotas de despesas.
const router = express.Router();

// Aplica autenticacao a todas as rotas abaixo.
router.use(authenticateToken);

// GET /expenses: lista despesas do usuario autenticado com filtros opcionais.
router.get('/', listExpenses);
// GET /expenses/:id: busca uma despesa especifica do usuario.
router.get('/:id', getExpenseById);
// POST /expenses: cria uma nova despesa para o usuario autenticado.
router.post('/', createExpense);
// PUT /expenses/:id: atualiza uma despesa existente do usuario.
router.put('/:id', updateExpense);
// DELETE /expenses/:id: remove uma despesa do usuario.
router.delete('/:id', deleteExpense);

// Exporta o router para ser usado no app.js.
module.exports = router;
