-- MySQL dump 10.13  Distrib 8.4.11, for Win64 (x86_64)
--
-- Host: localhost    Database: ecommerce_auth_db
-- ------------------------------------------------------
-- Server version	8.4.11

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
-- Current Database: `ecommerce_auth_db`
--

/*!40000 DROP DATABASE IF EXISTS `ecommerce_auth_db`*/;

CREATE DATABASE /*!32312 IF NOT EXISTS*/ `ecommerce_auth_db` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;

USE `ecommerce_auth_db`;

--
-- Table structure for table `cart_items`
--

DROP TABLE IF EXISTS `cart_items`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `cart_items` (
  `cart_item_id` bigint NOT NULL AUTO_INCREMENT,
  `user_id` bigint NOT NULL,
  `product_id` bigint NOT NULL,
  `quantity` int NOT NULL DEFAULT '1',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`cart_item_id`),
  UNIQUE KEY `uq_cart_user_product` (`user_id`,`product_id`),
  KEY `fk_cart_product` (`product_id`),
  KEY `idx_cart_user` (`user_id`),
  CONSTRAINT `fk_cart_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`product_id`) ON DELETE CASCADE,
  CONSTRAINT `fk_cart_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cart_items`
--

LOCK TABLES `cart_items` WRITE;
/*!40000 ALTER TABLE `cart_items` DISABLE KEYS */;
/*!40000 ALTER TABLE `cart_items` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `categories`
--

DROP TABLE IF EXISTS `categories`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `categories` (
  `category_id` bigint NOT NULL AUTO_INCREMENT,
  `category_name` varchar(100) NOT NULL,
  `description` text,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`category_id`),
  UNIQUE KEY `category_name` (`category_name`)
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `categories`
--

LOCK TABLES `categories` WRITE;
/*!40000 ALTER TABLE `categories` DISABLE KEYS */;
INSERT INTO `categories` VALUES (7,'Apple iPhone','Flagship Apple iPhones powered by A-series bionic chips, Super Retina XDR, and iOS.','2026-10-09 15:50:44'),(8,'Samsung Galaxy','Samsung flagship S-series and Z-fold foldable phones with Galaxy AI.','2026-10-09 15:50:44'),(9,'Google Pixel','Google Pixel phones with pure Android and Tensor AI capabilities.','2026-10-09 15:50:44'),(10,'OnePlus','High-performance flagship smartphones with SuperVOOC fast charging.','2026-10-09 15:50:44'),(11,'Xiaomi','Pro-grade camera smartphones with Leica optics and HyperOS.','2026-10-09 15:50:44'),(12,'Mobile Accessories','Fast chargers, wireless charging docks, MagSafe cases, and tempered protectors.','2026-10-09 15:50:44');
/*!40000 ALTER TABLE `categories` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `jwt_tokens`
--

DROP TABLE IF EXISTS `jwt_tokens`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `jwt_tokens` (
  `token_id` bigint NOT NULL AUTO_INCREMENT,
  `user_id` bigint NOT NULL,
  `jwt_token` text NOT NULL,
  `expiry_time` timestamp NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`token_id`),
  KEY `fk_jwt_tokens_user` (`user_id`),
  CONSTRAINT `fk_jwt_tokens_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=14 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `jwt_tokens`
--

LOCK TABLES `jwt_tokens` WRITE;
/*!40000 ALTER TABLE `jwt_tokens` DISABLE KEYS */;
INSERT INTO `jwt_tokens` VALUES (1,1,'eyJhbGciOiJIUzM4NCJ9.eyJzdWIiOiJyYW5pX3Nob3BwZXIiLCJpYXQiOjE3OTA1NzM5NTQsImV4cCI6MTc5MDY2MDM1NH0.n0dpBKTmNQlzrcndVVsl__nrqlDKVhgvrZJANBVgtDQ8QoapXmqlr5_aEYKVU6k1','2026-09-29 00:09:15','2026-09-28 00:09:15'),(2,1,'eyJhbGciOiJIUzM4NCJ9.eyJzdWIiOiJyYW5pX3Nob3BwZXIiLCJpYXQiOjE3OTA1NzM5ODIsImV4cCI6MTc5MDY2MDM4Mn0.RO6XiKaaaQzSjzrPnQ6Tcr2M8oj3DG2fsnEM6iV-Atqv9F0V-l7LfiyPX6xlvUvH','2026-09-29 00:09:43','2026-09-28 00:09:43'),(3,1,'eyJhbGciOiJIUzM4NCJ9.eyJzdWIiOiJyYW5pX3Nob3BwZXIiLCJpYXQiOjE3OTA1NzQyMzYsImV4cCI6MTc5MDY2MDYzNn0.NCCOenCbL-ChyLJf-PFF8fAg4YXeopmfO6vX3oURWkCuVT_jUp9DvCfpqzY7QdfE','2026-09-29 00:13:56','2026-09-28 00:13:56'),(4,1,'eyJhbGciOiJIUzM4NCJ9.eyJzdWIiOiJyYW5pIiwiaWF0IjoxNzkwNTc4MTM5LCJleHAiOjE3OTA2NjQ1Mzl9.FncRPmBkupRQz01xiRXAxfh3CAVk7SMzVQYXhsjSixI66TziSrnkalAuIz7hetTD','2026-09-29 01:19:00','2026-09-28 01:19:00'),(5,2,'eyJhbGciOiJIUzM4NCJ9.eyJzdWIiOiJ0ZXN0X3Nob3BwZXIiLCJpYXQiOjE3OTA4NTkzMDQsImV4cCI6MTc5MDk0NTcwNH0.oa5NJu_EqPwt3nC3kkRDwpcCqFqNHe1dUUV1O4p7a69a3IYVL2YtE5WXPddpje1M','2026-10-02 07:25:05','2026-10-01 07:25:05'),(6,3,'eyJhbGciOiJIUzM4NCJ9.eyJzdWIiOiJyYW5pcGF0aWwiLCJpYXQiOjE3OTA4NTk0NDUsImV4cCI6MTc5MDk0NTg0NX0.U1FeU6xZnQ9Dj7fwV_vkGRA0y1CYbrmufiQeYL_-8xrPaxSxNNqGs4QgZf3gAOGs','2026-10-02 07:27:26','2026-10-01 07:27:26'),(7,2,'eyJhbGciOiJIUzM4NCJ9.eyJzdWIiOiJ0ZXN0X3Nob3BwZXIiLCJpYXQiOjE3OTA4NjA4OTgsImV4cCI6MTc5MDk0NzI5OH0.ETDoGodDS5H7gjExlYFsVlLKj7djmwYwBLxRpgcp5XVQ9AwtYNzAfPCXEOKOTxX-','2026-10-02 07:51:39','2026-10-01 07:51:39'),(8,4,'eyJhbGciOiJIUzM4NCJ9.eyJzdWIiOiJkZW1vdXNlciIsImlhdCI6MTc5MTU2MTk2MSwiZXhwIjoxNzkxNjQ4MzYxfQ.SoxDMukoInVNmlW3NAAFgIcGIEWVaZBB-RbXoIJps0OJ4WVYW3mMPJkOyWlEKdj6','2026-10-10 10:36:01','2026-10-09 10:36:01'),(9,4,'eyJhbGciOiJIUzM4NCJ9.eyJzdWIiOiJkZW1vdXNlciIsImlhdCI6MTc5MTU2MTk5MSwiZXhwIjoxNzkxNjQ4MzkxfQ.tAqZ1zGjH0aQySnMQ9K0dE-DpDRScZeOnFflsgnI-fqegt7GCkMAchre3YSuQoyp','2026-10-10 10:36:32','2026-10-09 10:36:32'),(10,4,'eyJhbGciOiJIUzM4NCJ9.eyJzdWIiOiJkZW1vdXNlciIsImlhdCI6MTc5MTU2MjA1NSwiZXhwIjoxNzkxNjQ4NDU1fQ.Hv0o5dkcfCVoNmEaUYfhh7UN1wIL2W4-QcrPGqLQJWz5ijUGhk3vHQJNna4F6eFc','2026-10-10 10:37:35','2026-10-09 10:37:35'),(12,4,'eyJhbGciOiJIUzM4NCJ9.eyJzdWIiOiJkZW1vdXNlciIsImlhdCI6MTc5MjA2OTgzMywiZXhwIjoxNzkyMTU2MjMzfQ.BbT_m740HD3jM2_UWIQN9bHj-esnYhXt5U5cCWlokcQFZbwoocGQgCwm2YRzzc7N','2026-10-16 07:40:34','2026-10-15 07:40:34');
/*!40000 ALTER TABLE `jwt_tokens` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `order_items`
--

DROP TABLE IF EXISTS `order_items`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `order_items` (
  `order_item_id` bigint NOT NULL AUTO_INCREMENT,
  `order_id` bigint NOT NULL,
  `product_id` bigint NOT NULL,
  `quantity` int NOT NULL,
  `price_per_unit` decimal(10,2) NOT NULL,
  `total_price` decimal(10,2) NOT NULL,
  PRIMARY KEY (`order_item_id`),
  KEY `fk_order_items_product` (`product_id`),
  KEY `idx_order_items_order` (`order_id`),
  CONSTRAINT `fk_order_items_order` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_order_items_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`product_id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `order_items`
--

LOCK TABLES `order_items` WRITE;
/*!40000 ALTER TABLE `order_items` DISABLE KEYS */;
INSERT INTO `order_items` VALUES (1,1,1,1,199.99,199.99),(2,1,3,1,249.00,249.00),(3,2,3,1,249.00,249.00),(4,3,2,1,129.50,129.50),(5,4,7,1,134900.00,134900.00),(6,5,1,1,99900.00,99900.00),(7,6,7,1,134900.00,134900.00),(8,7,13,1,69999.00,69999.00);
/*!40000 ALTER TABLE `order_items` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `orders`
--

DROP TABLE IF EXISTS `orders`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `orders` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `user_id` bigint NOT NULL,
  `total_amount` decimal(10,2) NOT NULL,
  `status` varchar(50) DEFAULT 'COMPLETED',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `fk_orders_users` (`user_id`),
  CONSTRAINT `fk_orders_users` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `orders`
--

LOCK TABLES `orders` WRITE;
/*!40000 ALTER TABLE `orders` DISABLE KEYS */;
INSERT INTO `orders` VALUES (1,2,448.99,'COMPLETED','2026-10-01 12:55:05'),(2,3,249.00,'COMPLETED','2026-10-01 12:57:50'),(3,2,129.50,'COMPLETED','2026-10-01 13:21:39'),(4,4,134900.00,'COMPLETED','2026-10-09 16:07:35'),(5,4,99900.00,'COMPLETED','2026-10-09 17:36:58'),(6,4,134900.00,'COMPLETED','2026-10-15 13:10:34'),(7,4,69999.00,'COMPLETED','2026-10-15 13:14:43');
/*!40000 ALTER TABLE `orders` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `product_images`
--

DROP TABLE IF EXISTS `product_images`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `product_images` (
  `image_id` bigint NOT NULL AUTO_INCREMENT,
  `product_id` bigint NOT NULL,
  `image_url` varchar(500) NOT NULL,
  `is_primary` tinyint(1) DEFAULT '1',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`image_id`),
  KEY `idx_images_product` (`product_id`),
  CONSTRAINT `fk_image_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`product_id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=19 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `product_images`
--

LOCK TABLES `product_images` WRITE;
/*!40000 ALTER TABLE `product_images` DISABLE KEYS */;
INSERT INTO `product_images` VALUES (1,1,'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=80',1,'2026-10-01 13:12:23'),(2,2,'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=800&q=80',1,'2026-10-01 13:12:23'),(3,3,'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80',1,'2026-10-01 13:12:23'),(4,4,'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80',1,'2026-10-01 13:12:23'),(5,5,'https://images.unsplash.com/photo-1585060544812-6b45742d762f?auto=format&fit=crop&w=800&q=80',1,'2026-10-01 13:12:23'),(6,6,'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=800&q=80',1,'2026-10-01 13:12:23'),(7,7,'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=80',1,'2026-10-09 15:51:38'),(8,8,'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=800&q=80',1,'2026-10-09 15:51:38'),(9,9,'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=800&q=80',1,'2026-10-09 15:51:38'),(10,10,'https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=800&q=80',1,'2026-10-09 15:51:38'),(11,11,'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80',1,'2026-10-09 15:51:38'),(12,12,'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?auto=format&fit=crop&w=800&q=80',1,'2026-10-09 15:51:38'),(13,13,'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80',1,'2026-10-09 15:51:38'),(14,14,'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?auto=format&fit=crop&w=800&q=80',1,'2026-10-09 15:51:38'),(15,15,'https://images.unsplash.com/photo-1585060544812-6b45742d762f?auto=format&fit=crop&w=800&q=80',1,'2026-10-09 15:51:38'),(16,16,'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=800&q=80',1,'2026-10-09 15:51:38'),(17,17,'https://images.unsplash.com/photo-1586953208448-b95a79798f07?auto=format&fit=crop&w=800&q=80',1,'2026-10-09 15:51:38'),(18,18,'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=80',1,'2026-10-09 15:51:38');
/*!40000 ALTER TABLE `product_images` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `products`
--

DROP TABLE IF EXISTS `products`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `products` (
  `product_id` bigint NOT NULL AUTO_INCREMENT,
  `category_id` bigint NOT NULL,
  `product_name` varchar(255) NOT NULL,
  `description` text,
  `price` decimal(10,2) NOT NULL,
  `stock` int NOT NULL DEFAULT '50',
  `rating` decimal(2,1) DEFAULT '4.5',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`product_id`),
  KEY `idx_products_name` (`product_name`),
  KEY `idx_products_category` (`category_id`),
  CONSTRAINT `fk_product_category` FOREIGN KEY (`category_id`) REFERENCES `categories` (`category_id`) ON DELETE RESTRICT
) ENGINE=InnoDB AUTO_INCREMENT=19 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `products`
--

LOCK TABLES `products` WRITE;
/*!40000 ALTER TABLE `products` DISABLE KEYS */;
INSERT INTO `products` VALUES (1,7,'Apple iPhone 15 Pro (128GB - Natural Titanium)','A17 Pro chip with 6-core GPU, 6.1-inch Super Retina XDR with ProMotion, Titanium design with textured matte glass back, 48MP Main camera, Action button.',99900.00,24,4.8,'2026-10-01 13:12:23'),(2,8,'Samsung Galaxy S24 Ultra (256GB - Titanium Gray)','Snapdragon 8 Gen 3 for Galaxy, 6.8-inch Flat QHD+ Dynamic AMOLED 2X, Built-in S Pen, 200MP Main + 50MP 5x Periscope zoom, Galaxy AI photo assist.',98999.00,30,4.9,'2026-10-01 13:12:23'),(3,9,'Google Pixel 8 Pro (128GB - Obsidian)','Google Tensor G3 chip, 6.7-inch Super Actua LTPO OLED 120Hz, 50MP triple camera system, Best Take & Magic Audio Eraser, 5050mAh battery.',64999.00,35,4.7,'2026-10-01 13:12:23'),(4,10,'OnePlus 12 (256GB - Silky Black)','Snapdragon 8 Gen 3, 6.82-inch 2K 120Hz ProXDR display, 4th Gen Hasselblad Camera with 64MP 3x Periscope, 5400mAh battery, 80W SUPERVOOC.',54999.00,40,4.8,'2026-10-01 13:12:23'),(5,11,'Motorola Edge 50 Ultra 5G','Snapdragon 8s Gen 3, 6.7-inch Super HD 144Hz pOLED, Pantone validated color display and camera, 50MP triple camera, 125W TurboPower charging.',49999.00,20,4.6,'2026-10-01 13:12:23'),(6,11,'Sony Xperia 1 VI (256GB - Platinum Silver)','Snapdragon 8 Gen 3, 6.5-inch 120Hz FHD+ OLED powered by BRAVIA, 85-170mm true optical zoom camera, 2-day battery life, 3.5mm audio jack.',89999.00,15,4.7,'2026-10-01 13:12:23'),(7,7,'Apple iPhone 16 Pro Max','Apple A18 Pro Bionic processor, 6.9-inch Super Retina XDR OLED display with ProMotion 120Hz, Grade 5 Aerospace Titanium chassis, 48MP Fusion Triple Camera with 5x Optical Periscope Zoom, 256GB Storage, 8GB RAM, All-day 33h Battery, iOS 18 with Apple Intelligence.',134900.00,33,4.9,'2026-10-09 15:51:38'),(8,7,'Apple iPhone 16','Apple A18 Chip, 6.1-inch Super Retina XDR display, Camera Control button, 48MP 2-in-1 Fusion Camera, 128GB Storage, Dynamic Island, Aluminum casing with color-infused back glass, iOS 18.',79900.00,50,4.7,'2026-10-09 15:51:38'),(9,8,'Samsung Galaxy S25 Ultra 5G','Qualcomm Snapdragon 8 Elite Mobile Platform, 6.8-inch QHD+ Dynamic AMOLED 2X 120Hz, Embedded S-Pen stylus, 200MP Quad Camera with 100x Space Zoom, 512GB Storage, 16GB RAM, 5000mAh Battery with 45W Fast Charging, Galaxy AI with Live Translate.',129999.00,40,4.9,'2026-10-09 15:51:38'),(10,8,'Samsung Galaxy Z Fold 6','7.6-inch Dynamic AMOLED 2X foldable inner screen with 120Hz, 6.3-inch cover screen, Snapdragon 8 Gen 3, Armor Aluminum frame, 12GB RAM, 256GB Storage, Dual 50MP Cameras, IP48 water resistance.',164999.00,22,4.8,'2026-10-09 15:51:38'),(11,9,'Google Pixel 9 Pro XL','Google Tensor G4 Chip with Titan M2 security, Gemini Nano On-Device AI, 6.8-inch Super Actua OLED 120Hz, 50MP Pro Triple Camera with 30x Super Res Zoom, 16GB RAM, 256GB Storage, 5060mAh battery, 7 years of Android OS updates.',109999.00,30,4.8,'2026-10-09 15:51:38'),(12,9,'Google Pixel 8a','Google Tensor G3 Chip, 6.1-inch Actua OLED 120Hz, 64MP Dual Camera with Magic Editor & Audio Magic Eraser, 8GB RAM, 128GB Storage, 4492mAh battery, IP67 water resistant.',49999.00,55,4.6,'2026-10-09 15:51:38'),(13,10,'OnePlus 13 5G Flagship','Snapdragon 8 Elite Processor, 6.82-inch 2K 120Hz ProXDR Oriental Screen, 50MP Hasselblad Triple Camera system, 6000mAh Silicon-Carbon Glacier Battery, 100W SuperVOOC & 50W AIRVOOC Wireless, 16GB RAM, 512GB Storage.',69999.00,44,4.9,'2026-10-09 15:51:38'),(14,10,'OnePlus 12R','Snapdragon 8 Gen 2 Processor, 6.78-inch 1.5K 120Hz LTPO4 AMOLED display, 5500mAh Dual-cell battery, 100W SUPERVOOC charging, 16GB LPDDR5X RAM, 256GB UFS 3.1, Cryo-velocity cooling system.',39999.00,60,4.7,'2026-10-09 15:51:38'),(15,11,'Xiaomi 15 Pro Leica Edition','Snapdragon 8 Elite Processor, 6.73-inch 2K OLED Micro-Quad Curved display 120Hz, Leica Summilux Triple 50MP Cameras, 6100mAh Jinshajiang Battery with 90W HyperCharge, 16GB RAM, 512GB Storage, Xiaomi HyperOS 2.',74999.00,38,4.8,'2026-10-09 15:51:38'),(16,11,'Nothing Phone (2)','Iconic Glyph Interface with customized LED light glyphs, Qualcomm Snapdragon 8+ Gen 1, 6.7-inch flexible LTPO OLED 120Hz, 50MP Sony IMX890 Dual Camera with OIS, 12GB RAM, 256GB Storage, Nothing OS 2.5.',36999.00,40,4.7,'2026-10-09 15:51:38'),(17,12,'Apple MagSafe 25W Fast Charger','Fast wireless charging pad for iPhone 16 & iPhone 15 series, seamlessly snaps to magnets with 25W peak delivery, woven 2m cable, Qi2 wireless charging standard certified.',4500.00,85,4.8,'2026-10-09 15:51:38'),(18,12,'Anker 65W GaN Dual-Port Fast Charger','Ultra-compact GaNPrime technology, dual USB-C ports with ActiveShield 2.0 temperature monitoring, charges smartphones up to 3x faster than standard wall plugs, foldable prongs.',2999.00,110,4.9,'2026-10-09 15:51:38');
/*!40000 ALTER TABLE `products` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `user_id` bigint NOT NULL AUTO_INCREMENT,
  `username` varchar(50) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `role` varchar(20) NOT NULL DEFAULT 'Customer',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`user_id`),
  UNIQUE KEY `username` (`username`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'rani','rani@gmail.com','$2a$10$88Gonoy7lZQTegBdNM.6her6qL1xpl4A4SRODym6j3bGlTNAc/fxe','7894561230','Customer','2026-09-28 05:38:31'),(2,'test_shopper','shopper@store.com','$2a$10$oFwp9Ot/uI5/7eLbuTc/wOGxEJzAWf/z7DWwNqnkHaV6Y09qt/Aem','+1-555-123456','Customer','2026-10-01 12:55:04'),(3,'ranipatil','ranipatil8406@gmail.com','$2a$10$kTdUhkKpJhoazaC75hM7m.Fh61EZ7XvNJ/2ZLcQGUETqEoaMHGBD2','6366039036','Customer','2026-10-01 12:57:11'),(4,'demouser','demo@mobistore.com','$2a$10$ZIy2Op.vlBhiRrTnFsK6teCMsQWwqEUXf4VLWswdlEsj7Y/Gf/.2u','+15551234567','Customer','2026-10-09 16:05:50');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping routines for database 'ecommerce_auth_db'
--
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-10-15 18:52:47
