# Restaurant API

API REST para gerenciamento de pedidos de restaurante, desenvolvida apenas com **Node.js**, com foco em **fundamentos de backend**, regras de negócio e persistência de dados.

O projeto simula o funcionamento real de um restaurante, permitindo o gerenciamento de **produtos**, **mesas**, **sessões de mesas** e **pedidos**, garantindo integridade dos dados e controle correto do fluxo da aplicação.

---

## Funcionalidades

### Produtos

- Listar produtos
- Criar produtos
- Deletar produtos

### Mesas

- Listar mesas

### Sessões de Mesa

- Abrir sessão de uma mesa
- Encerrar sessão de uma mesa
- Garantir que uma mesa não tenha mais de uma sessão aberta ao mesmo tempo

### Pedidos

- Adicionar pedidos a uma sessão de mesa
- Listar pedidos de uma sessão
- Calcular o valor total dos pedidos da mesa

---

## Regras de Negócio

- Não é possível criar pedidos para sessões inexistentes
- Não é possível adicionar pedidos em mesas com sessão encerrada
- Não é possível adicionar pedidos com produtos inexistentes
- Integridade referencial garantida com chaves estrangeiras
- Validação de dados realizada no backend com Zod
- Controle de estado das mesas (sessão aberta ou encerrada)

---

## Tecnologias Utilizadas

- Node.js
- TypeScript
- Express
- Knex.js
- SQLite
- Zod
- Migrations
- Seeds
- Beekeeper Studio (visualização do banco de dados)
- Insomnia (testes das rotas)

---

## Estrutura do Projeto

```bash
src/
├── controllers/
├── database/
│   ├── migrations/
│   ├── seeds/
│   ├── types/
│   ├── database.db
│   └── knex.ts
├── middlewares/
├── routes/
├── utils/
├── server.ts
```

## Como Executar o Projeto

### 1. Instalar as dependências

npm install

### 2. Executar as migrations

npm run knex:migrate

### 3. Executar as seeds

npm run knex:seed

### 4. Iniciar a aplicação

npm run dev
