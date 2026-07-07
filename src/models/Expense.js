const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  // Model principal da aplicacao: cada despesa pertence a um usuario e uma categoria.
  const Expense = sequelize.define('Expense', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    descricao: {
      type: DataTypes.STRING(255),
      allowNull: false,
      validate: {
        notEmpty: true,
      },
    },
    valor: {
      // DECIMAL evita problemas comuns de precisao com valores financeiros.
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: {
        isDecimal: true,
        min: 0.01,
      },
    },
    data: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    status: {
      // Status controlado por ENUM para aceitar apenas os estados previstos.
      type: DataTypes.ENUM('PENDENTE', 'PAGA'),
      defaultValue: 'PENDENTE',
      allowNull: false,
      validate: {
        isIn: [['PENDENTE', 'PAGA']],
      },
    },
    categoriaId: {
      // Chave estrangeira para vincular a despesa a uma categoria.
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'categories',
        key: 'id',
      },
    },
    usuarioId: {
      // Chave estrangeira para manter cada despesa ligada ao dono correto.
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id',
      },
    },
  }, {
    tableName: 'expenses',
    timestamps: true,
  });

  return Expense;
};
