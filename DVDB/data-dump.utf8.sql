-- MySQL dump 10.13  Distrib 9.2.0, for Win64 (x86_64)
--
-- Host: localhost    Database: user_service_db
-- ------------------------------------------------------
-- Server version	9.2.0

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `money_requests`
--

DROP TABLE IF EXISTS `money_requests`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `money_requests` (
  `request_id` int NOT NULL AUTO_INCREMENT,
  `wallet_from_id` int NOT NULL,
  `wallet_to_id` int NOT NULL,
  `amount` int NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`request_id`),
  KEY `wallet_from_id` (`wallet_from_id`),
  KEY `wallet_to_id` (`wallet_to_id`),
  CONSTRAINT `money_requests_ibfk_1` FOREIGN KEY (`wallet_from_id`) REFERENCES `wallets` (`wallet_id`),
  CONSTRAINT `money_requests_ibfk_2` FOREIGN KEY (`wallet_to_id`) REFERENCES `wallets` (`wallet_id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `money_requests`
--

LOCK TABLES `money_requests` WRITE;
/*!40000 ALTER TABLE `money_requests` DISABLE KEYS */;
/*!40000 ALTER TABLE `money_requests` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `transactions`
--

DROP TABLE IF EXISTS `transactions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `transactions` (
  `wallet_from_id` int NOT NULL,
  `wallet_to_id` int NOT NULL,
  `amount` int NOT NULL,
  `transacted_at` timestamp NOT NULL DEFAULT (now()),
  PRIMARY KEY (`wallet_from_id`,`wallet_to_id`,`transacted_at`),
  KEY `transactions_wallets_to_id_fk` (`wallet_to_id`),
  CONSTRAINT `transactions_wallet_from_id_fk` FOREIGN KEY (`wallet_from_id`) REFERENCES `wallets` (`wallet_id`),
  CONSTRAINT `transactions_wallets_to_id_fk` FOREIGN KEY (`wallet_to_id`) REFERENCES `wallets` (`wallet_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `transactions`
--

LOCK TABLES `transactions` WRITE;
/*!40000 ALTER TABLE `transactions` DISABLE KEYS */;
INSERT INTO `transactions` VALUES (3,12,100,'2025-06-10 23:20:07'),(3,12,10,'2025-06-10 23:20:28'),(3,12,1011,'2025-06-10 23:20:41'),(3,12,100,'2025-06-11 00:18:31'),(3,13,1000,'2025-06-20 17:36:05'),(12,3,100,'2025-06-10 23:31:58'),(12,3,1,'2025-06-11 00:10:18'),(12,3,100,'2025-06-11 00:12:42'),(12,13,120,'2025-06-20 18:13:53'),(12,13,1000,'2025-06-23 14:42:28'),(13,12,1000,'2025-06-23 14:43:17');
/*!40000 ALTER TABLE `transactions` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `name` varchar(255) NOT NULL DEFAULT 'USER',
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (-1,'admin@admin.admin','$2b$10$IllXUcRdOJKl.mAlEkKy.Ost1M7Iu0Ke1aVtupAnI9zg7HbXxL.cS','2025-06-05 15:37:47','ADMIN'),(1,'testuser@example.com','$2b$10$aIOBevUm3a2e6Lri6q4DMu.KlmZQG/EcsnhGAC22i76lGd95UcZXS','2025-02-28 08:59:29','USER'),(2,'vadya@tpu.com','$2b$10$bagdFyXEWbVtxxTT53EEteQ6XCklIll3scgj9oiv0LPGguBY3RDv2','2025-02-28 10:34:22','VADYA'),(3,'test@lol.com','$2b$10$IQEeiGGPn2sgqTe9xR4tOuQpp6ZT5EigXpwyjfYfbWWbUHdF5n32G','2025-03-07 20:12:14','USER'),(4,'asd@asd','$2b$10$pFRlzxABp0ACeJiScmTPHu0DkunshvZ9dKAL9MV1.KH.S9.mQsdJa','2025-03-07 20:18:07','USER'),(5,'test@test.test','$2b$10$S4JgvfEic2JiRwEQ4oWr/.tZkN5OwDm0xUSh2RrjTtSyYUwqmWFSi','2025-03-09 11:38:22','USER'),(6,'test@test.com','$2b$10$wEOSknAh9zyCXAFxdLhGNeFTHS0eaC848IOgYY8k68y8P0aS0HbQO','2025-06-20 16:00:24','TEST');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `wallets`
--

DROP TABLE IF EXISTS `wallets`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `wallets` (
  `user_id` int NOT NULL,
  `wallet_id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `type` varchar(255) NOT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  PRIMARY KEY (`wallet_id`),
  KEY `FK_user_id` (`user_id`),
  CONSTRAINT `FK_user_id` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=16 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `wallets`
--

LOCK TABLES `wallets` WRITE;
/*!40000 ALTER TABLE `wallets` DISABLE KEYS */;
INSERT INTO `wallets` VALUES (-1,3,'BANK WALLET','BANK',1),(2,12,'счёт 1','debit',1),(2,13,'счёт 2','debit',1);
/*!40000 ALTER TABLE `wallets` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-02-16 11:06:59
