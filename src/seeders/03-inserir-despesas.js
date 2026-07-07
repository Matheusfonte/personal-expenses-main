'use strict';

/** @type {import('sequelize-cli').Seeder} */
module.exports = {
  // Insere despesas iniciais para testar listagem, filtros e dashboard.
  async up(queryInterface, Sequelize) {
    return queryInterface.bulkInsert('expenses', [
      {
        // Despesa paga de alimentacao do usuario 1.
        descricao: 'Almoco no restaurante',
        valor: 45.50,
        data: new Date('2024-01-15'),
        status: 'PAGA',
        categoriaId: 1,
        usuarioId: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        // Despesa paga de transporte do usuario 1.
        descricao: 'Combustivel',
        valor: 150.00,
        data: new Date('2024-01-14'),
        status: 'PAGA',
        categoriaId: 2,
        usuarioId: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        // Despesa paga de moradia do usuario 1.
        descricao: 'Aluguel do apartamento',
        valor: 1500.00,
        data: new Date('2024-01-01'),
        status: 'PAGA',
        categoriaId: 3,
        usuarioId: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        // Despesa pendente de saude do usuario 1.
        descricao: 'Consulta medica',
        valor: 200.00,
        data: new Date('2024-01-10'),
        status: 'PENDENTE',
        categoriaId: 4,
        usuarioId: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        // Despesa paga de entretenimento do usuario 1.
        descricao: 'Cinema',
        valor: 60.00,
        data: new Date('2024-01-13'),
        status: 'PAGA',
        categoriaId: 5,
        usuarioId: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        // Despesa do usuario 2 para testar que dados ficam separados por token.
        descricao: 'Cafe',
        valor: 15.00,
        data: new Date('2024-01-16'),
        status: 'PAGA',
        categoriaId: 1,
        usuarioId: 2,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  // Remove as despesas inseridas pelo seeder.
  async down(queryInterface, Sequelize) {
    return queryInterface.bulkDelete('expenses', null, {});
  },
};
