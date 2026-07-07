const { Op } = require('sequelize');
const { Category, Expense } = require('../models');

function buildExpenseFilters(query, usuarioId) {
  // Todas as consultas ficam limitadas ao usuario autenticado.
  const where = { usuarioId };
  const { categoria, categoriaId, status, dataInicio, dataFim, valorMin, valorMax } = query;

  if (categoria || categoriaId) {
    where.categoriaId = categoria || categoriaId;
  }

  if (status) {
    // Mantem o filtro de status dentro dos valores aceitos pelo model.
    if (!['PENDENTE', 'PAGA'].includes(status)) {
      const error = new Error('Status invalido. Use PENDENTE ou PAGA');
      error.status = 400;
      throw error;
    }

    where.status = status;
  }

  if (dataInicio || dataFim) {
    // Monta intervalo de datas usando operadores do Sequelize.
    where.data = {};
    if (dataInicio) where.data[Op.gte] = dataInicio;
    if (dataFim) where.data[Op.lte] = dataFim;
  }

  if (valorMin || valorMax) {
    // Monta intervalo de valores minimo/maximo.
    where.valor = {};
    if (valorMin) where.valor[Op.gte] = valorMin;
    if (valorMax) where.valor[Op.lte] = valorMax;
  }

  return where;
}

async function ensureCategoryExists(categoriaId) {
  // Confere se a categoria informada existe antes de criar/alterar uma despesa.
  const category = await Category.findByPk(categoriaId);
  return Boolean(category);
}

async function listExpenses(req, res, next) {
  try {
    // Os filtros da URL sao transformados no objeto where usado pelo Sequelize.
    const where = buildExpenseFilters(req.query, req.usuario.id);

    const despesas = await Expense.findAll({
      where,
      include: [{ model: Category, as: 'categoria', attributes: ['id', 'nome', 'descricao'] }],
      order: [['data', 'DESC'], ['id', 'DESC']],
    });

    res.json({
      mensagem: 'Despesas listadas com sucesso',
      total: despesas.length,
      despesas,
    });
  } catch (error) {
    next(error);
  }
}

async function getExpenseById(req, res, next) {
  try {
    // Busca pelo id da despesa e pelo id do usuario para impedir acesso a dados de outro usuario.
    const despesa = await Expense.findOne({
      where: {
        id: req.params.id,
        usuarioId: req.usuario.id,
      },
      include: [{ model: Category, as: 'categoria', attributes: ['id', 'nome', 'descricao'] }],
    });

    if (!despesa) {
      return res.status(404).json({ mensagem: 'Despesa nao encontrada' });
    }

    res.json({
      mensagem: 'Despesa encontrada',
      despesa,
    });
  } catch (error) {
    next(error);
  }
}

async function createExpense(req, res, next) {
  try {
    const { descricao, valor, data, status = 'PENDENTE', categoriaId } = req.body;

    // Campos obrigatorios para registrar uma despesa.
    if (!descricao || valor === undefined || valor === null || !categoriaId) {
      return res.status(400).json({
        mensagem: 'Descricao, valor e categoriaId sao obrigatorios',
      });
    }

    if (!(await ensureCategoryExists(categoriaId))) {
      return res.status(404).json({ mensagem: 'Categoria nao encontrada' });
    }

    // usuarioId vem do token, nao do body, para evitar que um usuario crie despesa para outro.
    const despesa = await Expense.create({
      descricao,
      valor,
      data,
      status,
      categoriaId,
      usuarioId: req.usuario.id,
    });

    res.status(201).json({
      mensagem: 'Despesa criada com sucesso',
      despesa,
    });
  } catch (error) {
    next(error);
  }
}

async function updateExpense(req, res, next) {
  try {
    // Atualiza apenas despesas pertencentes ao usuario autenticado.
    const despesa = await Expense.findOne({
      where: {
        id: req.params.id,
        usuarioId: req.usuario.id,
      },
    });

    if (!despesa) {
      return res.status(404).json({ mensagem: 'Despesa nao encontrada' });
    }

    if (req.body.categoriaId && !(await ensureCategoryExists(req.body.categoriaId))) {
      return res.status(404).json({ mensagem: 'Categoria nao encontrada' });
    }

    // Mantem os valores atuais quando algum campo nao e enviado no body.
    await despesa.update({
      descricao: req.body.descricao ?? despesa.descricao,
      valor: req.body.valor ?? despesa.valor,
      data: req.body.data ?? despesa.data,
      status: req.body.status ?? despesa.status,
      categoriaId: req.body.categoriaId ?? despesa.categoriaId,
    });

    res.json({
      mensagem: 'Despesa atualizada com sucesso',
      despesa,
    });
  } catch (error) {
    next(error);
  }
}

async function deleteExpense(req, res, next) {
  try {
    // Deleta apenas se a despesa existir e pertencer ao usuario autenticado.
    const despesa = await Expense.findOne({
      where: {
        id: req.params.id,
        usuarioId: req.usuario.id,
      },
    });

    if (!despesa) {
      return res.status(404).json({ mensagem: 'Despesa nao encontrada' });
    }

    await despesa.destroy();

    res.json({ mensagem: 'Despesa deletada com sucesso' });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  listExpenses,
  getExpenseById,
  createExpense,
  updateExpense,
  deleteExpense,
};
