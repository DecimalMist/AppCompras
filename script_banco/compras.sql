CREATE DATABASE app_compras;
USE app_compras;

CREATE TABLE compras (
  id_compra INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  quantidade INT NOT NULL,
  preco DECIMAL(10, 2) NOT NULL
);


INSERT INTO compras (nome, quantidade, preco) VALUES ('Arroz 5kg', 2, 28.50);