const express = require('express');
const {
  getTotalExpenses,
  getExpensesCount,
  getExpensesByCategory,
} = require('../controllers/dashboard');
const { authenticateToken } = require('../middlewares/auth');

// Router agrupa as rotas de resumo/estatisticas.
const router = express.Router();

// Aplica autenticacao a todas as rotas abaixo.
router.use(authenticateToken);

// GET /dashboard/total-expenses: soma o valor total das despesas do usuario.
router.get('/total-expenses', getTotalExpenses);
// GET /dashboard/expenses-count: conta quantas despesas o usuario tem.
router.get('/expenses-count', getExpensesCount);
// GET /dashboard/expenses-by-category: mostra total gasto por categoria.
router.get('/expenses-by-category', getExpensesByCategory);

// Exporta o router para ser usado no app.js.
module.exports = router;
