const express = require('express');
const { login } = require('../controllers/auth');

// Router agrupa as rotas relacionadas a autenticacao.
const router = express.Router();

// POST /auth/login: valida credenciais e retorna token JWT.
router.post('/login', login);

// Exporta o router para ser usado no app.js.
module.exports = router;
