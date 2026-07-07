'use strict';

/** @type {import('sequelize-cli').Seeder} */
module.exports = {
  // Insere categorias iniciais usadas para classificar despesas.
  async up(queryInterface, Sequelize) {
    return queryInterface.bulkInsert('categories', [
      {
        // Categoria para gastos com comida.
        nome: 'Alimentacao',
        descricao: 'Despesas com alimentacao e refeicoes',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        // Categoria para deslocamento e combustivel.
        nome: 'Transporte',
        descricao: 'Despesas com transporte e combustivel',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        // Categoria para custos da casa.
        nome: 'Moradia',
        descricao: 'Despesas com aluguel e contas da casa',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        // Categoria para gastos medicos.
        nome: 'Saude',
        descricao: 'Despesas medicas e farmaceuticas',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        // Categoria para lazer.
        nome: 'Entretenimento',
        descricao: 'Despesas com lazer e entretenimento',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  // Remove as categorias inseridas pelo seeder.
  async down(queryInterface, Sequelize) {
    return queryInterface.bulkDelete('categories', null, {});
  },
};
