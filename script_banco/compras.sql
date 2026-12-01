CREATE DATABASE app_compras;
USE app_compras;

CREATE TABLE compras (
  id_compra INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  quantidade INT NOT NULL,
  preco DECIMAL(10, 2) NOT NULL
);

USE app_compras;
SELECT * FROM compras;

INSERT INTO compras (nome, quantidade, preco) VALUES
('Stracciatella Branca', 2, 130),
('Creme Crocante Ovomaltine', 3, 78,99),
('Leite Em Pó', 6, 54,70),
('Café Capsula', 2, 32,00),
('Bebida Baunilha', 4, 250,00),
('Bebida Chocolate', 2, 260,00),
('Ovomaltine', 2, 65,00),
('Nutella', 5, 63,86);