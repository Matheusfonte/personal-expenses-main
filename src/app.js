const express = require('express');
const cors = require('cors');
require('dotenv').config();

require('./models');
const authRoutes = require('./routes/autenticacao');
const categoryRoutes = require('./routes/categorias');
const dashboardRoutes = require('./routes/painel');
const expenseRoutes = require('./routes/despesas');
const { register } = require('./controllers/auth');
const { errorHandler } = require('./middlewares/auth');

const app = express();
const port = process.env.PORT || 3000;

// Middlewares globais: libera CORS e permite receber JSON no corpo das requisicoes.
app.use(cors());
app.use(express.json());

// Rota inicial simples para confirmar que a API esta online.
app.get('/', (req, res) => {
  res.json({
    mensagem: 'API de controle de despesas',
    documentacao: '/docs/swagger.json',
  });
});

// Cadastro fica publico; login tambem. As demais rotas protegidas validam JWT nos routers.
app.post('/users', register);
app.use('/auth', authRoutes);
app.use('/categories', categoryRoutes);
app.use('/expenses', expenseRoutes);
app.use('/dashboard', dashboardRoutes);
app.use('/docs', express.static('src/docs'));

// Qualquer rota nao cadastrada cai aqui.
app.use((req, res) => {
  res.status(404).json({ mensagem: 'Rota nao encontrada' });
});

// Tratamento centralizado dos erros enviados com next(error).
app.use(errorHandler);

app.listen(port, () => {
  console.log(`Servidor rodando na porta: http://localhost:${port}`);
});

module.exports = app;
