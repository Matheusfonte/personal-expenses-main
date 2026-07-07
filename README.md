# API de Despesas Pessoais

API RESTful para controle de despesas desenvolvida com Node.js, Express, Sequelize, MySQL, JWT, bcrypt e dotenv, seguindo uma organizacao MVC.

## Tecnologias

- Node.js
- Express
- Sequelize
- MySQL
- JWT
- bcrypt
- dotenv
- cors

## Estrutura

```text
src/
  controllers/
  views/
  models/
  routes/
  middlewares/
  config/
  database/
  migrations/
  seeders/
  docs/
  app.js
```

## Como funciona

Fluxo direto da API:

1. `src/app.js` inicia o Express, libera JSON/CORS e registra as rotas.
2. `POST /users` cadastra usuario, criptografa a senha com bcrypt e devolve um JWT.
3. `POST /auth/login` valida email/senha e devolve um JWT.
4. Rotas de categorias, despesas e dashboard exigem `Authorization: Bearer <token>`.
5. `src/middlewares/auth.js` valida o token e coloca o usuario em `req.usuario`.
6. Controllers usam `req.usuario.id` para buscar/criar dados do usuario autenticado.
7. Models Sequelize representam as tabelas `users`, `categories` e `expenses`.
8. `src/models/index.js` liga os relacionamentos entre usuario, categoria e despesa.
9. Migrations criam as tabelas e seeders inserem dados iniciais.
10. Erros passam pelo `errorHandler`, que padroniza as respostas da API.

## Configuracao

Crie um arquivo `.env` na raiz:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=sua_senha
DB_NAME=personal_expenses
JWT_SECRET=sua_chave_jwt
JWT_EXPIRE=1d
```

Crie o banco no MySQL:

```sql
CREATE DATABASE personal_expenses;
```

Instale as dependencias e rode migrations/seeders:

```bash
npm install
npm run db:migrate
npm run db:seed
npm start
```

Servidor: `http://localhost:3000`

Swagger JSON: `http://localhost:3000/docs/swagger.json`

Collection Postman: `postman_collection.json`

## Autenticacao

Rotas publicas:

| Metodo | Rota | Descricao |
| --- | --- | --- |
| POST | `/users` | Cadastro de usuario |
| POST | `/auth/login` | Login com JWT |

As demais rotas usam `Authorization: Bearer <token>`.

## Categorias

| Metodo | Rota |
| --- | --- |
| GET | `/categories` |
| GET | `/categories/:id` |
| POST | `/categories` |
| PUT | `/categories/:id` |
| DELETE | `/categories/:id` |

Body de categoria:

```json
{
  "nome": "Alimentacao",
  "descricao": "Despesas com refeicoes"
}
```

## Despesas

| Metodo | Rota |
| --- | --- |
| GET | `/expenses` |
| GET | `/expenses/:id` |
| POST | `/expenses` |
| PUT | `/expenses/:id` |
| DELETE | `/expenses/:id` |

Body de despesa:

```json
{
  "descricao": "Almoco",
  "valor": 45.5,
  "data": "2026-06-16",
  "status": "PAGA",
  "categoriaId": 1
}
```

Filtros:

```http
GET /expenses?status=PAGA&categoria=1&dataInicio=2026-06-01&dataFim=2026-06-30&valorMin=10&valorMax=500
```

Tambem e aceito `categoriaId` como alias de `categoria`.

## Dashboard

| Metodo | Rota | Resposta |
| --- | --- | --- |
| GET | `/dashboard/total-expenses` | `{ "total": 3500.5 }` |
| GET | `/dashboard/expenses-count` | `{ "quantidade": 45 }` |
| GET | `/dashboard/expenses-by-category` | Lista com `{ "categoria": "Alimentacao", "total": 1200 }` |

## Sequelize

O projeto possui:

- migrations para `users`, `categories` e `expenses`
- seeders com usuarios, categorias e despesas
- associacoes `User.hasMany(Expense)`, `Category.hasMany(Expense)`, `Expense.belongsTo(User)` e `Expense.belongsTo(Category)`
- validacoes nos models
- filtros de consulta no controller de despesas

## Usuario de seed

Depois de `npm run db:seed`, use:

```json
{
  "email": "matheus@example.com",
  "senha": "senha123"
}
```
