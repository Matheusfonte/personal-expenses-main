'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  // up executa a criacao da tabela categories.
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('categories', {
      id: {
        // Chave primaria auto incremental.
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      nome: {
        // Nome unico da categoria.
        type: Sequelize.STRING(100),
        allowNull: false,
        unique: true,
      },
      descricao: {
        // Descricao opcional da categoria.
        type: Sequelize.STRING(255),
        allowNull: true,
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
  },

  // down desfaz a migration removendo a tabela.
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('categories');
  },
};
