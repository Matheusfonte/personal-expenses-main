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

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    mensagem: 'API de controle de despesas',
    documentacao: '/docs/swagger.json',
  });
});

app.post('/users', register);
app.use('/auth', authRoutes);
app.use('/categories', categoryRoutes);
app.use('/expenses', expenseRoutes);
app.use('/dashboard', dashboardRoutes);
app.use('/docs', express.static('src/docs'));

app.use((req, res) => {
  res.status(404).json({ mensagem: 'Rota nao encontrada' });
});

app.use(errorHandler);

app.listen(port, () => {
  console.log(`Servidor rodando na porta: http://localhost:${port}`);
});

module.exports = app;
