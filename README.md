# Gestor Financeiro

Sistema completo de gestão financeira com backend Node.js/Express/MongoDB e frontend Angular.

## Requisitos

- Node.js 18+
- Angular CLI
- MongoDB (local ou Atlas)

## Instalação

### Backend

```bash
cd backend
npm install
```

Crie um arquivo `.env` baseado no `.env.example`:

```env
MONGO_URI=mongodb://localhost:27017/gestor-financeiro
PORT=3000
```

### Frontend

```bash
cd frontend
npm install
```

## Como Rodar

### Iniciar Backend

```bash
cd backend
npm start
```

O servidor estará rodando em `http://localhost:3000`

Para desenvolvimento com auto-reload:
```bash
npm run dev
```

### Iniciar Frontend

```bash
cd frontend
ng serve --host 0.0.0.0 --disable-host-check
```

A aplicação estará disponível em `http://localhost:4200`

## Como Testar a API

### Criar Transação (POST)

```bash
curl -X POST http://localhost:3000/api/transactions \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Salário",
    "type": "entrada",
    "category": "Trabalho",
    "value": 5000,
    "date": "2025-11-24"
  }'
```

### Listar Transações (GET)

```bash
curl http://localhost:3000/api/transactions
```

### Filtrar por Categoria (GET)

```bash
curl http://localhost:3000/api/transactions?category=Trabalho
```

### Buscar Transação por ID (GET)

```bash
curl http://localhost:3000/api/transactions/{id}
```

### Atualizar Transação (PUT)

```bash
curl -X PUT http://localhost:3000/api/transactions/{id} \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Salário Atualizado",
    "type": "entrada",
    "category": "Trabalho",
    "value": 5500,
    "date": "2025-11-24"
  }'
```

### Deletar Transação (DELETE)

```bash
curl -X DELETE http://localhost:3000/api/transactions/{id}
```

## Estrutura do Projeto

```
gestor-financeiro/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js
│   │   ├── controllers/
│   │   │   └── transactionController.js
│   │   ├── models/
│   │   │   └── Transaction.js
│   │   ├── routes/
│   │   │   └── transactionRoutes.js
│   │   └── server.js
│   ├── .env.example
│   ├── .gitignore
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── app/
    │   │   ├── components/
    │   │   │   ├── transaction-form/
    │   │   │   └── transaction-list/
    │   │   ├── services/
    │   │   │   └── transaction.service.ts
    │   │   ├── app.component.ts
    │   │   └── app.config.ts
    │   ├── index.html
    │   └── styles.css
    └── package.json
```

## Funcionalidades

### Backend
- API REST completa
- Validação de dados
- Filtro por categoria
- Cálculo automático de saldo
- Conexão com MongoDB via Mongoose

### Frontend
- Listagem de transações
- Adicionar nova transação
- Editar transação existente
- Excluir transação
- Filtrar por categoria
- Visualização de saldo total (verde para positivo, vermelho para negativo)
- Interface limpa e responsiva

## Configuração do MongoDB

### MongoDB Local

Certifique-se de que o MongoDB está rodando localmente:

```bash
mongod
```

### MongoDB Atlas

1. Crie uma conta no [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Crie um cluster gratuito
3. Obtenha a string de conexão
4. Atualize o arquivo `.env` com a string de conexão

## Modelo de Dados

```javascript
{
  title: String,
  type: String,  // 'entrada' ou 'saida'
  category: String,
  value: Number,
  date: Date
}
```

## Validações

- `type`: Apenas aceita "entrada" ou "saida"
- `value`: Deve ser um número positivo
- Todos os campos são obrigatórios

## Dependências

### Backend
- express
- mongoose
- dotenv
- cors

### Frontend
- @angular/core
- @angular/common
- @angular/forms
- @angular/platform-browser

## Desenvolvimento

O projeto utiliza:
- **Backend**: Arquitetura MVC simples
- **Frontend**: Angular 17 com Standalone Components
- **Banco de Dados**: MongoDB com Mongoose ODM

## Licença

ISC
