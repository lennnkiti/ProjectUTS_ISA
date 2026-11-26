-- MySQL dump 10.13  Distrib 8.0.36, for Linux (x86_64)
--
-- Host: 127.0.0.1    Database: isa_uts
-- ------------------------------------------------------
-- Server version	8.4.13-0ubuntu0.26.04.2

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `files`
--

DROP TABLE IF EXISTS `files`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `files` (
  `idfiles` int NOT NULL AUTO_INCREMENT,
  `user_iduser` int NOT NULL,
  `original_name` varchar(255) NOT NULL,
  `encrypted_name` varchar(255) NOT NULL,
  `file_hash` varchar(128) NOT NULL,
  `encryption_iv` varchar(255) NOT NULL,
  `uploaded_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`idfiles`),
  KEY `fk_files_user_idx` (`user_iduser`),
  CONSTRAINT `fk_files_user` FOREIGN KEY (`user_iduser`) REFERENCES `user` (`iduser`)
) ENGINE=InnoDB AUTO_INCREMENT=32 DEFAULT CHARSET=utf8mb3;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `files`
--

LOCK TABLES `files` WRITE;
/*!40000 ALTER TABLE `files` DISABLE KEYS */;
INSERT INTO `files` VALUES (14,3,'20250802_163411.jpg','21aee1190bb152742ab39bf91eb2200c_1778137526.enc','83e908a337e6915b8bb74d9f71ea9f93aad0934f5df3e5480779487b31b38c22','FcwR481tJbDIijKrhEU/kA==','2026-05-07 14:05:26'),(15,3,'20250802_164100.jpg','f7f69a9f7c13bb5103a001a9cd446f87_1778137539.enc','b7314124aaa410789669e4466582ef8c44047554f8d12a40f514e3828c0e686f','Fait1tKfhq8QU/zkM0rNTg==','2026-05-07 14:05:39'),(16,3,'20250802_163603.jpg','00fec06c509eb8a67eb0722277782aea_1778138134.enc','c73bcbbdc14f4ffa64ad2286f62cc20862a8864fe0dc4f19100913fd548cbd63','womJYOtaKn49kczR0QKqtQ==','2026-05-07 14:15:34'),(17,3,'20250802_181634.jpg','c614cf0f66355dba5a622ad2f7daa054_1778138884.enc','3b341e1e6c4db4cd1af97496b8d551e46b468e8a9f6d9ddfba2811166a562c0d','CD6NcyZWgbAFY78jggdlBQ==','2026-05-07 14:28:04'),(18,7,'20250802_163411.jpg','d53d10b33c5418264966f80d3ef03631_1778143550.enc','05e77593d890e7c0b4edb38d5c604f5ebeba797d03d36ed8f63d1f6bbc2aade2','93sgmrwjbc2TjH2pKiCLYA==','2026-05-07 15:45:50'),(19,3,'IMG-20260507-WA0023.jpg','273a32eee28cf0716b2228baa7d07e72_1778156050.enc','6998b4f3bd9b7486b88d1ec5e643decb43af437367c689de35363cabea576361','kIa7fTKq1Oii49NojAqdvw==','2026-05-07 19:14:10'),(21,5,'Screenshot 2026-05-07 191834.png','3a8ad265e4765e2a0e93c7f80c61be9f_1778156326.enc','29590071a99ccbfd076bb09c475f49f3ae39c5af47aedcdd5a9ba520967a19de','wgXDEljdNkkkca6RgfU+6A==','2026-05-07 19:18:46'),(22,8,'IMG-20260507-WA0037.jpg','7edd7edf9460bc8a0798e3f073a58457_1778156364.enc','c375f6f11f8defaa81e16522856b1b55cd53acf61915662bc2b12a9e4830756f','IgTtsSyRkicOmd/T+3rppA==','2026-05-07 19:19:24'),(23,10,'IMG-20260507-WA0037.jpg','896919b212003f7e88994db49ea051b3_1778158578.enc','cbfbb22a92eb617a1b929daaa97c8ca04c95a3262906d8a1e3a21f7ed8e58043','9INosReK89CMOYa3vhoCYg==','2026-05-07 19:56:18'),(24,3,'image.jpg','e2b01cf64c531cd0ed87c76decf4e92a_1778159892.enc','418ecf47ad1e06a16e372963e721547d55669394f054893851f03ea01da6e0be','PfOgUevt95L0UFeMQlkwXQ==','2026-05-07 20:18:12'),(25,3,'IMG_0393.jpeg','232ec54195455738aca57f9456a44d3c_1778203617.enc','25a1f4e958082b59f8269b3ff7027cc2067b37595b49215b9fac40aea13beb92','4v31Z2OFlQo7ypPYAF5zWw==','2026-05-08 08:26:57'),(26,3,'IMG_0390.jpeg','5d3ac4f53bec56ed501658526010d4f2_1778205037.enc','ef646c0a71079a1831570b867f1ced838c1a85301fd5fc78c7199cffbd103abb','LaPxqoohNi0wBKKnzkpsew==','2026-05-08 08:50:37'),(27,3,'IMG_0394.jpeg','1af3493386c2f8e86233ced488925c75_1778205172.enc','7d72376c5e6b9e9b795f59525f97698841d62fe071768bec5e72181b293b2227','XcfWA04A6Y6wSUrL+O8gEQ==','2026-05-08 08:52:52'),(28,3,'20250802_163603.jpg','c06462e380dc5224a5cb99400b93d9a5_1778206234.enc','4cedf78acdabf8d4396b70f157b243acaf681b3d861fce6604a8c71ece631b00','mW5RVFRQSaJLA5pzXzZaKw==','2026-05-08 09:10:34');
/*!40000 ALTER TABLE `files` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `login_attempts`
--

DROP TABLE IF EXISTS `login_attempts`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `login_attempts` (
  `id` int NOT NULL AUTO_INCREMENT,
  `ip_address` varchar(45) NOT NULL,
  `email` varchar(255) NOT NULL,
  `success` tinyint(1) NOT NULL DEFAULT '0',
  `attempted_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_ip` (`ip_address`),
  KEY `idx_attempted` (`attempted_at`)
) ENGINE=InnoDB AUTO_INCREMENT=25 DEFAULT CHARSET=utf8mb3;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `login_attempts`
--

LOCK TABLES `login_attempts` WRITE;
/*!40000 ALTER TABLE `login_attempts` DISABLE KEYS */;
INSERT INTO `login_attempts` VALUES (1,'127.0.0.1','hai@gmail.com',0,'2026-05-02 02:11:27'),(2,'127.0.0.1','hai@gmail.com',0,'2026-05-02 02:11:32'),(3,'127.0.0.1','hai@gmail.com',0,'2026-05-02 02:11:35'),(4,'127.0.0.1','hai@gmail.com',0,'2026-05-02 02:11:41'),(5,'127.0.0.1','christopheralbert151105@gmail.com',0,'2026-05-02 02:12:07'),(6,'127.0.0.1','hai@gmail.com',0,'2026-05-02 02:12:12'),(7,'127.0.0.1','hai@gmail.com',0,'2026-05-02 02:21:10'),(8,'127.0.0.1','dennis@gmail.com',0,'2026-05-06 22:46:13'),(9,'127.0.0.1','jolem@ubaya.com',0,'2026-05-07 13:40:10'),(10,'127.0.0.1','ewaeaw@gmail',0,'2026-05-07 15:03:54'),(11,'10.122.229.13','s160424093@gmail.com',0,'2026-05-07 19:14:02'),(12,'10.122.229.13','s160424093@gmail.com',0,'2026-05-07 19:14:26'),(13,'10.122.229.44','christopheralbert151105@gmail.com',0,'2026-05-07 20:11:02'),(14,'10.122.229.44','christopheralbert151105@gmail.com',0,'2026-05-07 20:11:09'),(15,'10.122.229.6','dennis@kam.com',0,'2026-05-07 20:17:35'),(16,'10.122.229.44','ubaya@gmail.com',0,'2026-05-08 08:32:01'),(17,'127.0.0.1','sqt_tester_1795015127030@ubaya.ac.id',0,'2026-11-18 22:18:49'),(18,'127.0.0.1','sqt_tester_1795015240959@ubaya.ac.id',0,'2026-11-18 22:20:43'),(19,'127.0.0.1','sqt_tester_1795015258694@ubaya.ac.id',0,'2026-11-18 22:21:01'),(20,'127.0.0.1','sqt_tester_1795015499704@ubaya.ac.id',0,'2026-11-18 22:25:00'),(21,'127.0.0.1','sqt_tester_1795015510191@ubaya.ac.id',0,'2026-11-18 22:25:11'),(22,'127.0.0.1','sqt_tester_1795015547871@ubaya.ac.id',0,'2026-11-18 22:25:48'),(23,'127.0.0.1','sqt_tester_1795015557000@ubaya.ac.id',0,'2026-11-18 22:25:58'),(24,'127.0.0.1','admin@securefilesharing.local',0,'2026-11-18 22:26:37');
/*!40000 ALTER TABLE `login_attempts` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `security_logs`
--

DROP TABLE IF EXISTS `security_logs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `security_logs` (
  `id` int NOT NULL AUTO_INCREMENT,
  `event_type` varchar(50) NOT NULL,
  `detail` text,
  `ip_address` varchar(45) NOT NULL,
  `user_agent` varchar(255) DEFAULT NULL,
  `user_iduser` int DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `user_iduser` (`user_iduser`),
  CONSTRAINT `security_logs_ibfk_1` FOREIGN KEY (`user_iduser`) REFERENCES `user` (`iduser`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=33 DEFAULT CHARSET=utf8mb3;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `security_logs`
--

LOCK TABLES `security_logs` WRITE;
/*!40000 ALTER TABLE `security_logs` DISABLE KEYS */;
INSERT INTO `security_logs` VALUES (1,'LOGIN_FAILED','Email: hai@gmail.com','127.0.0.1','Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/147.0.0.0 Safari/537.36',NULL,'2026-05-02 02:11:27'),(2,'LOGIN_FAILED','Email: hai@gmail.com','127.0.0.1','Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/147.0.0.0 Safari/537.36',NULL,'2026-05-02 02:11:32'),(3,'LOGIN_FAILED','Email: hai@gmail.com','127.0.0.1','Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/147.0.0.0 Safari/537.36',NULL,'2026-05-02 02:11:35'),(4,'LOGIN_FAILED','Email: hai@gmail.com','127.0.0.1','Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/147.0.0.0 Safari/537.36',NULL,'2026-05-02 02:11:41'),(5,'LOGIN_FAILED','Email: christopheralbert151105@gmail.com','127.0.0.1','Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/147.0.0.0 Safari/537.36',NULL,'2026-05-02 02:12:07'),(6,'BRUT_FORCE_BLOCKED','Email: hai@gmail.com','127.0.0.1','Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/147.0.0.0 Safari/537.36',NULL,'2026-05-02 02:12:12'),(7,'LOGIN_FAILED','Email: hai@gmail.com','127.0.0.1','Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/147.0.0.0 Safari/537.36',NULL,'2026-05-02 02:12:12'),(8,'BRUT_FORCE_BLOCKED','Email: hai@gmail.com','127.0.0.1','Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/147.0.0.0 Safari/537.36',NULL,'2026-05-02 02:21:10'),(9,'LOGIN_FAILED','Email: hai@gmail.com','127.0.0.1','Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/147.0.0.0 Safari/537.36',NULL,'2026-05-02 02:21:10'),(10,'BRUT_FORCE_BLOCKED','Email: ubaya@gmail.com','127.0.0.1','Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/147.0.0.0 Safari/537.36',NULL,'2026-05-02 02:21:18'),(11,'LOGIN_FAILED','Email: dennis@gmail.com','127.0.0.1','Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/148.0.0.0 Safari/537.36',NULL,'2026-05-06 22:46:13'),(12,'LOGIN_FAILED','Email: jolem@ubaya.com','127.0.0.1','Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/148.0.0.0 Safari/537.36',NULL,'2026-05-07 13:40:10'),(13,'FILE_INTEGRITY_FAILED','File 20250802_163603.jpg hash mismatch!','127.0.0.1','Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/148.0.0.0 Safari/537.36',3,'2026-05-07 14:18:49'),(14,'FILE_INTEGRITY_FAILED','File 20250802_163603.jpg hash mismatch!','127.0.0.1','Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/148.0.0.0 Safari/537.36',3,'2026-05-07 14:19:14'),(15,'LOGIN_FAILED','Email: ewaeaw@gmail','127.0.0.1','Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/148.0.0.0 Safari/537.36',NULL,'2026-05-07 15:03:54'),(16,'LOGIN_FAILED','Email: s160424093@gmail.com','10.122.229.13','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/148.0.0.0 Safari/537.36',NULL,'2026-05-07 19:14:02'),(17,'LOGIN_FAILED','Email: s160424093@gmail.com','10.122.229.13','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/148.0.0.0 Safari/537.36',NULL,'2026-05-07 19:14:26'),(18,'LOGIN_FAILED','Email: christopheralbert151105@gmail.com','10.122.229.44','Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/148.0.0.0 Safari/537.36',NULL,'2026-05-07 20:11:02'),(19,'LOGIN_FAILED','Email: christopheralbert151105@gmail.com','10.122.229.44','Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/148.0.0.0 Safari/537.36',NULL,'2026-05-07 20:11:09'),(20,'LOGIN_FAILED','Email: dennis@kam.com','10.122.229.6','Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 Safari Line/26.5.0',NULL,'2026-05-07 20:17:35'),(21,'LOGIN_FAILED','Email: ubaya@gmail.com','10.122.229.44','Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/148.0.0.0 Safari/537.36',NULL,'2026-05-08 08:32:01'),(22,'LOGIN_FAILED','Email: sqt_tester_1795015127030@ubaya.ac.id','127.0.0.1','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.8154.6 Safari/537.36',NULL,'2026-11-18 22:18:49'),(23,'LOGIN_FAILED','Email: sqt_tester_1795015240959@ubaya.ac.id','127.0.0.1','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.8154.6 Safari/537.36',NULL,'2026-11-18 22:20:43'),(24,'LOGIN_FAILED','Email: sqt_tester_1795015258694@ubaya.ac.id','127.0.0.1','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.8154.6 Safari/537.36',NULL,'2026-11-18 22:21:01'),(25,'LOGIN_FAILED','Email: sqt_tester_1795015499704@ubaya.ac.id','127.0.0.1','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.8154.6 Safari/537.36',NULL,'2026-11-18 22:25:00'),(26,'LOGIN_FAILED','Email: sqt_tester_1795015510191@ubaya.ac.id','127.0.0.1','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.8154.6 Safari/537.36',NULL,'2026-11-18 22:25:11'),(27,'BRUT_FORCE_BLOCKED','Email: sqt_tester_1795015547871@ubaya.ac.id','127.0.0.1','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.8154.6 Safari/537.36',NULL,'2026-11-18 22:25:48'),(28,'LOGIN_FAILED','Email: sqt_tester_1795015547871@ubaya.ac.id','127.0.0.1','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.8154.6 Safari/537.36',NULL,'2026-11-18 22:25:48'),(29,'BRUT_FORCE_BLOCKED','Email: sqt_tester_1795015557000@ubaya.ac.id','127.0.0.1','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.8154.6 Safari/537.36',NULL,'2026-11-18 22:25:58'),(30,'LOGIN_FAILED','Email: sqt_tester_1795015557000@ubaya.ac.id','127.0.0.1','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.8154.6 Safari/537.36',NULL,'2026-11-18 22:25:58'),(31,'BRUT_FORCE_BLOCKED','Email: admin@securefilesharing.local','127.0.0.1','Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36',NULL,'2026-11-18 22:26:37'),(32,'LOGIN_FAILED','Email: admin@securefilesharing.local','127.0.0.1','Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36',NULL,'2026-11-18 22:26:37');
/*!40000 ALTER TABLE `security_logs` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `shared_link`
--

DROP TABLE IF EXISTS `shared_link`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `shared_link` (
  `idshared_link` int NOT NULL AUTO_INCREMENT,
  `files_idfiles` int NOT NULL,
  `token` varchar(255) NOT NULL,
  `expired_at` datetime NOT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`idshared_link`),
  KEY `fk_shared_link_files1_idx` (`files_idfiles`),
  CONSTRAINT `fk_shared_link_files1` FOREIGN KEY (`files_idfiles`) REFERENCES `files` (`idfiles`)
) ENGINE=InnoDB AUTO_INCREMENT=23 DEFAULT CHARSET=utf8mb3;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `shared_link`
--

LOCK TABLES `shared_link` WRITE;
/*!40000 ALTER TABLE `shared_link` DISABLE KEYS */;
INSERT INTO `shared_link` VALUES (6,16,'9ca0480d44670057f367397970da70c4b50f730a184a0380205f812fa1a0c613','2026-05-08 14:16:19','2026-05-07 14:16:19'),(7,18,'d7e3581ca5d0df0216a2fe2a5c45f65b73cdfc6ac27186f3d1ede08a96432fd9','2026-05-08 16:22:56','2026-05-07 16:22:56'),(8,19,'811079efebe0be0e4f42be16e3e4750b24a0693ac4acacff534c3a3ea3c55032','2026-05-08 19:14:37','2026-05-07 19:14:37'),(10,21,'54f1fda5adc2b185b9f5e9481cd74df4aaaca1d5c3130abdd9b2f7e9b0c408a0','2026-05-08 19:19:04','2026-05-07 19:19:04'),(11,22,'59459a9d092439384f87aaacc0a2c2719f3660992dd4edef41460429f6b3dc0d','2026-05-08 19:20:28','2026-05-07 19:20:28'),(12,23,'8a5acba928fd21e3e398b5d9e23821c1b967b2d7d3105315a64c047fd289e72b','2026-05-08 19:57:00','2026-05-07 19:57:00'),(13,23,'1ff196f938c7d1f22a07ade4667431b292e1c3dbcfa302a274fbbe6ec6a78fdd','2026-05-08 20:00:39','2026-05-07 20:00:39'),(14,23,'72ee3325aad396de2f817d62a7b00adad002dbbb4989722eb1e94f31e4c25669','2026-05-08 20:03:17','2026-05-07 20:03:17'),(15,19,'7003177816edf7b5e83363be13c13d1a6ae43ee40949b1a56b6ddba4d4b96f57','2026-05-08 20:11:47','2026-05-07 20:11:47'),(16,24,'182cc7bb1277a8103236e40da650f7a6af7f2531bcbf121680264e0f0bda3f11','2026-05-08 20:18:50','2026-05-07 20:18:50'),(17,24,'bb39c6e23e9341d2da5979d2bd1e8b4a0fe7fca769079dd71586734136ddef9e','2026-05-08 20:20:24','2026-05-07 20:20:24'),(18,24,'1449094e025b2c3645438fe2e3bba12d3fc519d11426b9e0ba496e2d0583f218','2026-05-09 08:24:18','2026-05-08 08:24:18'),(19,28,'a63295fedc6192acf0f8f13827d8f0d10624cbe99dba64422fb83eb7432d7ffb','2026-05-09 09:11:38','2026-05-08 09:11:38');
/*!40000 ALTER TABLE `shared_link` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `user`
--

DROP TABLE IF EXISTS `user`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `user` (
  `iduser` int NOT NULL AUTO_INCREMENT,
  `name` varchar(45) NOT NULL,
  `email` varchar(45) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('admin','user') NOT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`iduser`)
) ENGINE=InnoDB AUTO_INCREMENT=17 DEFAULT CHARSET=utf8mb3;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `user`
--

LOCK TABLES `user` WRITE;
/*!40000 ALTER TABLE `user` DISABLE KEYS */;
INSERT INTO `user` VALUES (1,'Administrator','admin@securefilesharing.local','$2a$12$BN8KfFK52IK7ZpByd4Fmf.7d2BPkLZUjVTv0cDmHUJ5CZvPR.NNQu','admin','2026-04-27 15:16:20'),(3,'Christopher Albert','ubaya@gmail.com','$2y$12$c1QyNyUPsSbZfyhTiZaRZez9QfdoynAsMEwBJw.IYOAvwd4TtSGfS','user','2026-04-30 12:30:20'),(4,'Valentino Fittivaldi','lennnn@gmail.com','$2y$12$Ib8ZnuXZ3vyCk.XMRQFdUuVRtm5b337MoH59hS9MearM5LGQdsEbO','user','2026-05-01 13:16:14'),(5,'Dennis','dennis@ubaya.com','$2y$12$bQwUen5o1A3mBQxZn45Xz.dtjwfQ/nyedHoZ5x0w9AarQqF.EhSdK','user','2026-05-06 22:27:28'),(6,'Jolem','jolem@ubaya.com','$2y$12$5NrzQAa4nF582EKNBEdOI.i1yIIMBMbyiYL18FLvnPpzGdHY/QoSm','user','2026-05-07 13:28:33'),(7,'Han CG','hcg@gmail.com','$2y$12$rM2lQU7guLIjXEJimt7jausgInhDkXStsKa0c2l7E960oC8Bbldnq','user','2026-05-07 15:39:29'),(8,'Jojo','jonathansalem00@gmail.com','$2y$12$YArejXI23brTW9oeVWAdCenkiSJvLdR6Bt.0ulGhZ/3zOdSl/cCai','user','2026-05-07 19:18:42'),(9,'John Doe','jonathan0909@hi.com','$2y$12$pKAEJEkXHo2XlTmzAuRPCe2T9Ij0h/YJnw0mp6OEnfmvoPN24YYs6','user','2026-05-07 19:23:40'),(10,'budispeed','budi@gmail.com','$2y$12$JkLk7quljuB/Ds5lksKW/u3uHngmVnO/SjGA1Rpf/8CfJYdbMct/y','user','2026-05-07 19:54:46'),(11,'dennis','dennis@kam.com','$2y$12$03CXYxs8Q6tc8d95FNei8uIb3UNgMqMzVKJbr9xZT18Og4csFtYGO','user','2026-05-07 20:17:15'),(12,'Tester SQT Ubaya','sqt_tester_1795015127030@ubaya.ac.id','$2y$12$rWJa6nOQBbO7gUhXQccLTOduXoFsTWxgfI69ZirIC/WUw2EA4YFNe','user','2026-11-18 22:18:48'),(13,'Tester SQT Ubaya','sqt_tester_1795015240959@ubaya.ac.id','$2y$12$2EgJt0mLw1TUBnJYrCkSHOAMUYua2SXeluQtjwHSVdO5F8mC/Bt1u','user','2026-11-18 22:20:42'),(14,'Tester SQT Ubaya','sqt_tester_1795015258694@ubaya.ac.id','$2y$12$Zc7n9.UGyaDzUTP7kp8dtu.BXTHFb4G0wmMsHFWPXCuND2p6zuo2C','user','2026-11-18 22:20:59'),(15,'Tester SQT Ubaya','sqt_tester_1795015493947@ubaya.ac.id','$2y$12$NBrdzzubdhN10XsiDjLrbumj0o/DG17cy88TpA8ZwyiJgpXthB9aq','user','2026-11-18 22:24:55'),(16,'Tester SQT Ubaya','sqt_tester_1795015552920@ubaya.ac.id','$2y$12$VnDRJLGSRVQvLNzyGfHDmeG6T8dAUBoDpVZAy7TK2ZINnkeapfrHu','user','2026-11-18 22:25:54');
/*!40000 ALTER TABLE `user` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-11-19  7:41:39
