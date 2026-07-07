'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  // up executa a criacao da tabela users.
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('users', {
      id: {
        // Chave primaria auto incremental.
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      nome: {
        // Nome do usuario.
        type: Sequelize.STRING(100),
        allowNull: false,
      },
      email: {
        // Email unico usado no login.
        type: Sequelize.STRING(100),
        allowNull: false,
        unique: true,
      },
      senha: {
        // Armazena o hash da senha.
        type: Sequelize.STRING(255),
        allowNull: false,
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
    await queryInterface.dropTable('users');
  },
};
