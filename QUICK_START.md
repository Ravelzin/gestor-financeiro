# Quick Start - Gestor Financeiro

## Instalação Rápida

### Backend

```bash
cd backend
npm install
cp .env.example .env
```

Edite o arquivo `.env` se necessário, depois inicie:

```bash
npm start
```

### Frontend

```bash
cd frontend
npm install
ng serve --host 0.0.0.0 --disable-host-check
```

## Acesso

- **Backend API**: http://localhost:3000
- **Frontend**: http://localhost:4200

## Teste Rápido

Criar uma transação de entrada:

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

Listar todas as transações:

```bash
curl http://localhost:3000/api/transactions
```

## MongoDB

Certifique-se de ter o MongoDB rodando:

```bash
mongod
```

Ou use MongoDB Atlas (cloud) atualizando o `.env`:

```
MONGO_URI=mongodb+srv://usuario:senha@cluster.mongodb.net/gestor-financeiro
```

## Checklist

- [ ] Node.js instalado
- [ ] MongoDB rodando
- [ ] Backend instalado e rodando
- [ ] Frontend instalado e rodando
- [ ] Testar criação de transação
- [ ] Acessar interface web

## Funcionalidades Principais

1. Adicionar transações (entrada/saída)
2. Listar transações
3. Editar transações
4. Excluir transações
5. Filtrar por categoria
6. Visualizar saldo total

## Troubleshooting

### Backend não conecta ao MongoDB
- Verifique se o MongoDB está rodando: `mongod`
- Verifique a string de conexão no `.env`

### Frontend não encontra a API
- Verifique se o backend está rodando na porta 3000
- Verifique CORS no backend

### Porta já em uso
- Backend: Altere `PORT` no `.env`
- Frontend: Use `ng serve --port 4201`
