// Importa o módulo nativo 'http' do Node.js para criar o servidor
const http = require('http');

// Importa a aplicação Express configurada no arquivo app.js
const app = require('./app');

// Define a porta do servidor: usa a porta do ambiente (produção) ou 3000 por padrão (local)
const port = process.env.PORT || 3000;
app.listen(3000, '0.0.0.0', () => {
console.log('Servidor rodando na porta 3000');
});
// Cria o servidor HTTP passando o 'app' como responsável por tratar as requisições
const server = http.createServer(app);

// Inicia o servidor para escutar requisições na porta definida e confirma no terminal
server.listen(port, () => {
  console.log(`Servidor rodando na porta ${port}`);
});