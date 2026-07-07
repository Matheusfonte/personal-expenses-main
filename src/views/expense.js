const expenseController = require('../controllers/expense.js');

// View antiga de despesas: concentra respostas HTTP para um controller de despesas.
class ExpenseView {

    // Lista todas as despesas.
    getAll(req, res) {

        // Chama o controller responsavel por buscar os dados.
        const expenses = expenseController.getAll();

        // Se nao encontrou dados, retorna 404.
        if (!expenses) {
            return res.status(404).send('Nenhuma despesa encontrada');
        }

        // Retorna a lista encontrada.
        res.status(200).send(expenses);
    }

    // Busca despesa por ID.
    getById(req, res) {

        // Converte o ID recebido na URL para numero.
        const id = Number(req.params.id);

        // Busca uma despesa especifica no controller.
        const expense = expenseController.getById(id);

        // Se a despesa nao existe, retorna 404.
        if (!expense) {
            return res.status(404).send('Despesa nao encontrada');
        }

        // Retorna a despesa encontrada.
        res.status(200).send(expense);
    }

    // Cria uma nova despesa.
    create(req, res) {

        // Pega os dados enviados no body.
        const { title, amount, category, date, description } = req.body;

        // Validacao dos campos obrigatorios.
        if (!title || !amount || !category || !date) {
            return res.status(400).send('Todos os campos sao obrigatorios');
        }

        // Envia os dados para o controller criar a despesa.
        const expense = expenseController.create(title, amount, category, date, description);

        // Retorna a despesa criada.
        res.status(201).send(expense);
    }

    // Atualiza uma despesa.
    update(req, res) {

        // Converte o ID recebido na URL para numero.
        const id = Number(req.params.id);

        // Verifica se a despesa existe antes de atualizar.
        const expenseExists = expenseController.existsExpense(id);

        // Se nao existe, retorna 404.
        if (!expenseExists) {
            return res.status(404).send('Despesa nao encontrada');
        }

        // Pega os novos dados do body.
        const { title, amount, category, date, description } = req.body;

        // Valida os campos obrigatorios.
        if (!title || !amount || !category || !date) {
            return res.status(400).send('Todos os campos sao obrigatorios');
        }

        // Envia os dados para o controller atualizar.
        const expense = expenseController.update(id, title, amount, category, date, description);

        // Retorna a despesa atualizada.
        res.status(200).send(expense);
    }

    // Remove uma despesa.
    delete(req, res) {

        // Converte o ID recebido na URL para numero.
        const id = Number(req.params.id);

        // Verifica se a despesa existe antes de deletar.
        const expenseExists = expenseController.existsExpense(id);

        // Se nao existe, retorna 404.
        if (!expenseExists) {
            return res.status(404).send('Despesa nao encontrada');
        }

        // Deleta a despesa pelo controller.
        expenseController.delete(id);

        // 204 indica sucesso sem corpo na resposta.
        res.status(204).send();
    }

}

// Exporta a classe para ser usada por rotas que adotem essa camada de view.
module.exports = ExpenseView;
