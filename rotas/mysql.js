const mysql = require('mysql2');

// Cria um pool de conexões com o banco MySQL
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',          // Usuário padrão do MySQL
  password: 'PedroDecimal70@', 
  database: 'app_compras',
  port: 3306             // Porta padrão do MySQL
});

// Testa a conexão ao iniciar o servidor
pool.getConnection((err, connection) => {
  if (err) {
    console.error('Erro ao conectar no MySQL:', err.message);
  } else {
    console.log('Conectado ao MySQL com sucesso!');
    connection.release();
  }
});

module.exports = pool;