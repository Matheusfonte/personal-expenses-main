'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  // up executa a criacao da tabela expenses.
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('expenses', {
      id: {
        // Chave primaria auto incremental.
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      descricao: {
        // Texto que identifica a despesa.
        type: Sequelize.STRING(255),
        allowNull: false,
      },
      valor: {
        // Valor financeiro com duas casas decimais.
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false,
      },
      data: {
        // Data em que a despesa ocorreu.
        type: Sequelize.DATEONLY,
        allowNull: false,
        defaultValue: Sequelize.fn('NOW'),
      },
      status: {
        // Estado da despesa: pendente ou paga.
        type: Sequelize.ENUM('PENDENTE', 'PAGA'),
        defaultValue: 'PENDENTE',
        allowNull: false,
      },
      categoriaId: {
        // Relaciona a despesa com uma categoria.
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'categories',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      usuarioId: {
        // Relaciona a despesa com o usuario dono.
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      createdAt: {
        // Data de criacao do registro.
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.fn('NOW'),
      },
      updatedAt: {
        // Data da ultima atualizacao do registro.
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.fn('NOW'),
      },
    });

    // Cria indices para melhorar buscas por usuario, categoria e status.
    await queryInterface.addIndex('expenses', ['usuarioId']);
    await queryInterface.addIndex('expenses', ['categoriaId']);
    await queryInterface.addIndex('expenses', ['status']);
  },

  // down desfaz a migration removendo a tabela.
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('expenses');
  },
};
