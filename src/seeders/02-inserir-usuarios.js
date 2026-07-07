'use strict';

const bcrypt = require('bcrypt');

/** @type {import('sequelize-cli').Seeder} */
module.exports = {
  // Insere usuarios iniciais para testes da API.
  async up(queryInterface, Sequelize) {
    // A mesma senha de teste e criptografada antes de ser salva.
    const hashedPassword = await bcrypt.hash('senha123', 10);

    return queryInterface.bulkInsert('users', [
      {
        // Usuario principal informado no README.
        nome: 'Matheus Goncalves',
        email: 'matheus@example.com',
        senha: hashedPassword,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        // Segundo usuario para testar isolamento de despesas por usuario.
        nome: 'Joao Silva',
        email: 'joao@example.com',
        senha: hashedPassword,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  // Remove os usuarios inseridos pelo seeder.
  async down(queryInterface, Sequelize) {
    return queryInterface.bulkDelete('users', null, {});
  },
};
