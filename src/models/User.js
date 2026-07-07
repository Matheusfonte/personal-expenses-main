const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  // Model do usuario: guarda dados de acesso e e dono das despesas.
  const User = sequelize.define('User', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    nome: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        notEmpty: true,
        len: [3, 100],
      },
    },
    email: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true,
      },
    },
    senha: {
      // Recebe o hash da senha, nunca a senha em texto puro.
      type: DataTypes.STRING(255),
      allowNull: false,
      validate: {
        notEmpty: true,
      },
    },
  }, {
    tableName: 'users',
    timestamps: true,
  });

  return User;
};

