// Importa o framework Express
const express = require('express');

// Cria o roteador para organizar as rotas de compras
const router = express.Router();

const mysql = require('./mysql'); // Importa o módulo de conexão com o MySQL

// Rota GET na raiz ('/') deste arquivo
// Como o app.js já aplica o prefixo '/api.compras', o endereço completo fica:
// req = dados da requisição que chegou do cliente 
// res = objeto usado para montar e enviar a resposta de volta
// next = função para passar o controle para o próximo middleware

// http://localhost:3000/api.compras

router.get('/', (req, res, next) => {
  mysql.query('SELECT * FROM compras', (error, results) => {
    if (error) {
      res.status(500).send({
        mensagem: 'Erro ao buscar compras'
      });
    } 
      res.status(200).send({
        mensagem: 'Lista de compras',
        compras: results
      });
    
  });
});

// Rota GET com parâmetro de rota (id_compra) para retornar detalhes de uma compra específica  http://localhost:3000/api.compras/id_compra

router.get('/:id_compra', (req, res, next) => {
  const id = req.params.id_compra; //pega id da compra

  mysql.query('SELECT * FROM compras WHERE id_compra = ?', [id], (error, results) => {
    if (error) {
      res.status(500).send({
        mensagem: 'Erro ao buscar compra'
      });
    }
    if (results.length === 0) {
      return res.status(404).send({
        mensagem: 'Compra não encontrada'
      });
    }
      
        res.status(200).send({
        mensagem: 'Detalhes de uma compra',
        compra: results[0]
      });
    
  });
});

// Rota POST serve para inserir uma nova compra

router.post('/', (req, res, next) => {
  const novaCompra = {
    nome: req.body.nome,
    quantidade: req.body.quantidade,
    preco: req.body.preco
  };

  mysql.query('INSERT INTO compras SET ?', novaCompra, (error, results) => {
    if (error) {
      return res.status(500).send({
        mensagem: 'Erro ao inserir compra',
        erro: error.message
      });
    }

    res.status(201).send({
      mensagem: 'Compra inserida com sucesso',
      compraCriada: {
        id_compra: results.insertId,
        ...novaCompra
      }
    });
  });
});

// Rota Put com parâmetro de rota (id_compra) para atualizar uma compra existente
router.put('/:id_compra', (req, res, next) => {
  const id = req.params.id_compra;
  const compraAtualizada = {
    nome: req.body.nome,
    quantidade: req.body.quantidade,
    preco: req.body.preco
  };
  // Executa a consulta SQL para atualizar a compra com o id fornecido
  mysql.query('UPDATE compras SET ? WHERE id_compra = ?', [compraAtualizada, id], (error, results) => {
    // Se houver um erro na consulta SQL, retorna um status 500 com a mensagem de erro
    if (error) {
      return res.status(500).send({
        mensagem: 'Erro ao atualizar compra',
        erro: error.message
      });
    }
    //caso alguem tente atualizar uma compra que não existe, o affectedRows será 0, então retornamos um erro 404 
    if (results.affectedRows === 0) {
        return res.status(404).send({ mensagem: 'Compra não encontrada' });
    }
   // Retorna a resposta de sucesso com os dados da compra atualizada
    res.status(200).send({
      mensagem: 'Compra atualizada com sucesso',
      compraAtualizada: compraAtualizada
    });
  });
});

// Rota DELETE com parâmetro de rota (id_compra) para deletar uma compra existente
router.delete('/:id_compra', (req, res, next) => {
  const id = req.params.id_compra;
 
  // Executa a consulta SQL para deletar a compra com o id fornecido
  mysql.query('DELETE FROM compras WHERE id_compra = ?', [id], (error, results) => {
    if (error) {
      return res.status(500).send({
        mensagem: 'Erro ao deletar compra',
        erro: error.message
      });
    }
    //caso alguem tente deletar uma compra que não existe, o affectedRows será 0, então retornamos um erro 404
    if (results.affectedRows === 0) {
        return res.status(404).send({ mensagem: 'Compra não encontrada' });
    }
    // Retorna a resposta de sucesso com a mensagem de que a compra foi deletada
    res.status(200).send({
      mensagem: 'Compra deletada com sucesso',
      id: id
    });
  });
});

// Exporta o roteador para que o app.js consiga importar e registrar essas rotas
module.exports = router;