// Importação das bibliotecas (dependências) usadas no projeto
const express = require('express');
const morgan = require('morgan');
const bodyParser = require('body-parser');
const cors = require('cors');

// Inicialização do Express e definição do endereço base da API
const app = express();
const url_base = '/api.compras';

// Middlewares (configurações aplicadas em todas as requisições)
app.use(cors()); // Libera o acesso da API para outros endereços/origens
app.use(morgan('dev')); // Mostra o log das requisições no terminal para debug
app.use(bodyParser.urlencoded({ extended: false })); // Aceita dados simples de formulários
app.use(bodyParser.json()); // Permite receber e ler dados no formato JSON

// Importação e registro das rotas da aplicação
const compras = require('./rotas/compras');
app.use(url_base, compras); // Tudo que chegar em /api.compras vai para o arquivo compras.js

// Exporta o app configurado para ser iniciado pelo server.js
module.exports = app;