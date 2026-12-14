# CRUD com Node.js, Express, SQLite e Bootstrap

Este projeto é um **CRUD simples** em que armazenamos dados no banco de dados e consumimos a API no front-end, desenvolvido com **Node.js + Express + SQLite** no back-end e **Bootstrap** no front-end.  
O objetivo é demonstrar como integrar uma API com um front-end para gerenciamento de dados.

---

## Tecnologias utilizadas

- [Node.js](https://nodejs.org/)
- [Express](https://expressjs.com/)
- [Bootstrap](https://getbootstrap.com/)

---

## Como rodar o projeto

### 1. Clone este repositório
```
git clone https://github.com/Jhonnatavieira/CRUD-BOOKLIST.git
cd crud-booklist
```
### 2. Instale as dependências 
``` 
npm install
```
### 3. Inicie o servidor
```
npm run dev
```
O servidor rodará em:
http://localhost:3000 

### Endpoints da API
A API possui os seguintes endpoints:

```
GET /api/book → Lista todos os livro

GET /api/book/:id → Busca um livro específico pelo ID

GET /api/book/serch → Busca um livro específico pelo Titulo

POST /api/book → Cria um novo livro

PUT /api/book/:id → Atualiza um livro existente

DELETE /api/book/:id → Remove um livro
```