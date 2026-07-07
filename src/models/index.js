const sequelize = require('../database');
const { DataTypes } = require('sequelize');

// Carrega os modelos
const UserModel = require('./User');
const CategoryModel = require('./Category');
const ExpenseModel = require('./Expense');

// Inicializa os modelos
const User = UserModel(sequelize);
const Category = CategoryModel(sequelize);
const Expense = ExpenseModel(sequelize);

// Define os relacionamentos
User.hasMany(Expense, {
  // Um usuario pode ter varias despesas.
  foreignKey: 'usuarioId',
  as: 'expenses',
});

Expense.belongsTo(User, {
  // Cada despesa pertence a um usuario.
  foreignKey: 'usuarioId',
  as: 'usuario',
});

Category.hasMany(Expense, {
  // Uma categoria pode aparecer em varias despesas.
  foreignKey: 'categoriaId',
  as: 'expenses',
});

Expense.belongsTo(Category, {
  // Cada despesa pertence a uma categoria.
  foreignKey: 'categoriaId',
  as: 'categoria',
});

// Exporta a conexao e os models ja relacionados.
module.exports = {
  sequelize,
  User,
  Category,
  Expense,
};
