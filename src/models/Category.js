const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  // Model de categorias usadas para classificar as despesas.
  const Category = sequelize.define('Category', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    nome: {
      // Nome unico evita categorias duplicadas na listagem.
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true,
      validate: {
        notEmpty: true,
        len: [3, 100],
      },
    },
    descricao: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
  }, {
    tableName: 'categories',
    timestamps: true,
  });

  return Category;
};
