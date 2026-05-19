CREATE DATABASE IF NOT EXISTS user_service_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_0900_ai_ci;

USE user_service_db;

SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS money_requests;
DROP TABLE IF EXISTS transactions;
DROP TABLE IF EXISTS wallets;
DROP TABLE IF EXISTS users;
SET FOREIGN_KEY_CHECKS = 1;

CREATE TABLE users (
  id int NOT NULL AUTO_INCREMENT,
  email varchar(255) NOT NULL,
  password varchar(255) NOT NULL,
  created_at timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  name varchar(255) NOT NULL DEFAULT 'USER',
  PRIMARY KEY (id),
  UNIQUE KEY email (email)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE wallets (
  user_id int NOT NULL,
  wallet_id int NOT NULL AUTO_INCREMENT,
  name varchar(255) NOT NULL,
  type varchar(255) NOT NULL,
  is_active tinyint(1) NOT NULL DEFAULT '1',
  PRIMARY KEY (wallet_id),
  KEY FK_user_id (user_id),
  CONSTRAINT FK_user_id FOREIGN KEY (user_id) REFERENCES users (id)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE transactions (
  wallet_from_id int NOT NULL,
  wallet_to_id int NOT NULL,
  amount int NOT NULL,
  transacted_at timestamp NOT NULL DEFAULT (now()),
  PRIMARY KEY (wallet_from_id, wallet_to_id, transacted_at),
  KEY transactions_wallets_to_id_fk (wallet_to_id),
  CONSTRAINT transactions_wallet_from_id_fk FOREIGN KEY (wallet_from_id) REFERENCES wallets (wallet_id),
  CONSTRAINT transactions_wallets_to_id_fk FOREIGN KEY (wallet_to_id) REFERENCES wallets (wallet_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE money_requests (
  request_id int NOT NULL AUTO_INCREMENT,
  wallet_from_id int NOT NULL,
  wallet_to_id int NOT NULL,
  amount int NOT NULL,
  created_at timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (request_id),
  KEY wallet_from_id (wallet_from_id),
  KEY wallet_to_id (wallet_to_id),
  CONSTRAINT money_requests_ibfk_1 FOREIGN KEY (wallet_from_id) REFERENCES wallets (wallet_id),
  CONSTRAINT money_requests_ibfk_2 FOREIGN KEY (wallet_to_id) REFERENCES wallets (wallet_id)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
