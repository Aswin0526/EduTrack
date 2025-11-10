-- MySQL dump 10.13  Distrib 9.1.0, for Win64 (x86_64)
--
-- Host: localhost    Database: wee2b_project1
-- ------------------------------------------------------
-- Server version	9.1.0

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
-- Table structure for table `11a_students`
--

USE bwjgqrmqnkwbwsnnycb2;


DROP TABLE IF EXISTS `11a_students`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `11a_students` (
  `id` int NOT NULL,
  `rollno` int NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) DEFAULT NULL,
  `fathername` varchar(255) DEFAULT NULL,
  `mothername` varchar(255) DEFAULT NULL,
  `fathermno` char(10) DEFAULT NULL,
  `mothermno` char(10) DEFAULT NULL,
  `DOB` date DEFAULT NULL,
  `username` varchar(10) NOT NULL,
  `password` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`rollno`),
  UNIQUE KEY `id` (`id`),
  UNIQUE KEY `username` (`username`),
  CONSTRAINT `11a_students_chk_1` CHECK ((`name` <> _utf8mb4'')),
  CONSTRAINT `11a_students_chk_2` CHECK (regexp_like(`fathermno`,_utf8mb4'^[0-9]{10}$')),
  CONSTRAINT `11a_students_chk_3` CHECK (regexp_like(`mothermno`,_utf8mb4'^[0-9]{10}$'))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `11a_students`
--

LOCK TABLES `11a_students` WRITE;
/*!40000 ALTER TABLE `11a_students` DISABLE KEYS */;
INSERT INTO `11a_students` VALUES (1,1,'Aarav Sharma','aarav.sharma@gmail.com','Sharma','Sunita','9898789878','8987876897','2025-02-19','11A_1','$2a$10$g6jpMRmAcjIEyed2/kcVhO0XvVwWHpuI4YH3lP.KWmwT7UL7Ml/Ka'),(2,2,'Ishaan Verma','ishaan.verma@example.com','Sanjay Verma','Pooja Verma','9856741230','8745632108','2007-02-15','11A_2','$2a$10$/lPXdC3mwckkepwhD1k12eyqUZMgx8AJiQJT9D1fA/ms/k0dNh3xi'),(3,3,'Ananya Iyer','ananya.iyer@example.com','Suresh Iyer','Lakshmi Iyer','9845632178','8754321096','2007-03-20','11A_3','$2a$10$pbdLpVbzil.Lf7XFjNE6teM9SsrG2loSMpERVx8adi7R168DZz6Pi'),(4,4,'Rohan Patel','rohan@example.com','Rajesh Patel','Meena Patel','9832145678','8743210985','2007-04-12','11A_4','$2a$10$GU7mbJ1Z6RBxRqzuE35XKeBwDA.TI7tIr3uEgowYEKl4NATPu8qem'),(5,5,'Priya Reddy','priya.reddy@example.com','Anil Reddy','Shanthi Reddy','9823456710','8732109876','2007-05-05','11A_5','$2a$10$l/Kd3lTo6yxMRGjcKy7bU.BJS5bWPvhtkieSqo7ScolWqis7VL7gm'),(6,6,'Vikram Nair','vikram.nair@example.com','Ravi Nair','Geeta Nair','9812345678','8721098765','2007-06-18','11A_6','$2a$10$naEWkQkRyVQz5EaTLe3u0..efQwR3OByWSAfOEew7GGdRx/3Z1Asy'),(7,7,'Sanya Malhotra','sanya.malhotra@example.com','Amit Malhotra','Neha Malhotra','9801234567','8710987654','2007-07-23','11A_7','$2a$10$i9iBaLErOzhsJ7LIPCilQuzkAWqYeWUydnnIcNR9duJQG4AHm0j/C'),(8,8,'Arjun Das','arjun.das@example.com','Sudhir Das','Rekha Das','9790123456','8709876543','2007-08-30','11A_8','$2a$10$WdrJrwcJ2b3tEVFaAV7gYewPPmQPLD/dLFAYRLbpIS7.mI/.KUK6q'),(9,9,'Meera Choudhary','meera.choudhary@example.com','Vikas Choudhary','Suman Choudhary','9789012345','8698765432','2007-09-17','11A_9','$2a$10$ICOqw2A1AhdEq6Z.GHBnM.0mTXkoYJaMVBQFaXFWZfyaB923mbkyG'),(10,10,'Rahul Yadav','rahul.yadav@example.com','Devendra Yadav','Kiran Yadav','9778901234','8687654321','2007-10-08','11A_10','$2a$10$zsYbsp.UTlDwqHpSVH5.R.vE0O/ZNDjb0SpuaffkSqDLYpmOwqKme'),(11,11,'Kavya Joshi','kavya.joshi@example.com','Manoj Joshi','Rita Joshi','9767890123','8676543210','2007-11-05','11A_11','$2a$10$70OVQTrk6PoyxWwc6mKrF.lUjUZBYzxu2tSm3VoaQ00/jBgpWRy7e'),(12,12,'Yash Mehta','yash.mehta@example.com','Harish Mehta','Sarita Mehta','9756789012','8665432109','2007-12-25','11A_12','$2a$10$vAY2wYv1RVlo.F1Rm/rU3ezCTF.Agj9DML0BxcTPyV86XwVQHEbdC'),(13,13,'Pooja Srivastava','pooja.srivastava@example.com','Dinesh Srivastava','Sushma Srivastava','9745678901','8654321098','2007-01-14','11A_13','$2a$10$rm.KOs9TspSjrSZKPDSfp.Dmg2JMe/3CPTw3c7mosqGdrVbzEnTQ.'),(14,14,'Aditya Kapoor','aditya.kapoor@example.com','Mohan Kapoor','Leena Kapoor','9734567890','8643210987','2007-02-28','11A_14','$2a$10$x6xkB4/EaaycBVSfQM1Ee.mvjdA308zNeRRVNGjZx8RnIzigSkNQC'),(15,15,'Sneha Saxena','sneha.saxena@example.com','Kamal Saxena','Renu Saxena','9723456789','8632109876','2007-03-18','11A_15','$2a$10$iRItaQBEMfMoPq8khQ8ei.91NTACBflvNtbjMkc3Gx9UoWV0YqN6W'),(16,16,'Manav Arora','manav.arora@example.com','Sandeep Arora','Anita Arora','9712345678','8621098765','2007-04-29','11A_16','$2a$10$PFuwltc28Nfv/oRopZWQUe1MAoEeo8Q0IG1YnqwbYXOwtyUXzXXdG'),(17,17,'Neha Bansal','neha.bansal@example.com','Vivek Bansal','Madhuri Bansal','9701234567','8610987654','2007-05-07','11A_17','$2a$10$jSa6jxkxX0lZzxTf/5Qlou429iZ7PNl3mymyP7oxB8AEQGAKqWC7O'),(18,18,'Rajat Tiwari','rajat.tiwari@example.com','Raghav Tiwari','Indu Tiwari','9690123456','8609876543','2007-06-16','11A_18','$2a$10$IkLeBjjX9EX60FpcHN4f8.0bL54sVJB3jmbHv9ru25jlSYNJgpb7.'),(19,19,'Divya Chauhan','divya.chauhan@example.com','Ashok Chauhan','Sunanda Chauhan','9689012345','8598765432','2007-07-25','11A_19','$2a$10$6gdQTxhTiR2Nfupn03CLeOfsAEjioE3SdzRc9IJHyA2Ki.ZdRr97i'),(20,20,'Nikhil Agrawal','nikhil.agrawal@example.com','Alok Agrawal','Meera Agrawal','9678901234','8587654321','2007-08-13','11A_20','$2a$10$66VDd/deiVOZCSe.VKHAy.NcP5uXugx3HAn2IhxcLyKRAe.jv.PGO'),(21,21,'Tanya Mishra','tanya.mishra@example.com','Vinod Mishra','Seema Mishra','9667890123','8576543210','2007-09-02','11A_21','$2a$10$a/oJmBFmvhXYWxXR9BPFwer8E5vftOvcDiyS4l7/fg9s3OrGISg/e'),(22,22,'Varun Sethi','varun.sethi@example.com','Rajeev Sethi','Rekha Sethi','9656789012','8565432109','2007-10-29','11A_22','$2a$10$72WGsdeWBEpUDVc2ZMTYce.W2GSVjSTc1nyp3WOQHr/nBdWeE.AHO'),(23,23,'Aisha Khan','aisha.khan@example.com','Shahid Khan','Nasreen Khan','9645678901','8554321098','2007-11-11','11A_23','$2a$10$pBgyTukpYXLxYyM/M1eCdekXj0poUA6rsh5YbeYdZhq9EOOLROOaO'),(24,24,'Harshit Pandey','harshit.pandey@example.com','Narayan Pandey','Sumitra Pandey','9634567890','8543210987','2007-12-22','11A_24','$2a$10$nL20ZTmdJ5q5Fiq78oZuWe7rrkBZRtoY1lxdFb887Pp4YyHr0ybh2'),(25,25,'Sakshi Gupta','sakshi.gupta@example.com','Vikrant Gupta','Jyoti Gupta','9623456789','8532109876','2007-01-09','11A_25','$2a$10$ZeJkq7alr6974kOy7G.oIePlLY7J9KybOcYqUE2x8F7rXy0VYGwIy'),(26,26,'Abhinav Singh','abhinav.singh@example.com','Surendra Singh','Madhavi Singh','9612345678','8521098765','2007-02-19','11A_26','$2a$10$8lZlCmlN9zDMlhB1inUsROwbBWLeAiGGbV/pOTfh.WXmhpQwtejB2'),(27,27,'Riya Kapoor','riya.kapoor@example.com','Anup Kapoor','Shalini Kapoor','9601234567','8510987654','2007-03-28','11A_27','$2a$10$CPqqbj8JRKpl8Zk7NVURGe.eKHtNpGkxB7jMdsb2R.HXoK9kcSKwu'),(28,28,'Jayant Bhardwaj','jayant.b@example.com','Vikas Bhardwaj','Preeti Bhardwaj','9590123456','8509876543','2007-04-14','11A_28','$2a$10$b3ChtTh19TQbFvtELhkPfeBHz1cPw0GE0lrZfdmg/gBt4sCE6deMm');
/*!40000 ALTER TABLE `11a_students` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `12a_students`
--

DROP TABLE IF EXISTS `12a_students`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `12a_students` (
  `id` int NOT NULL,
  `rollno` int NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) DEFAULT NULL,
  `fathername` varchar(255) DEFAULT NULL,
  `mothername` varchar(255) DEFAULT NULL,
  `fathermno` char(10) DEFAULT NULL,
  `mothermno` char(10) DEFAULT NULL,
  `DOB` date DEFAULT NULL,
  `username` varchar(10) NOT NULL,
  `password` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`rollno`),
  UNIQUE KEY `id` (`id`),
  UNIQUE KEY `username` (`username`),
  CONSTRAINT `12a_students_chk_1` CHECK ((`name` <> _utf8mb4'')),
  CONSTRAINT `12a_students_chk_2` CHECK (regexp_like(`fathermno`,_utf8mb4'^[0-9]{10}$')),
  CONSTRAINT `12a_students_chk_3` CHECK (regexp_like(`mothermno`,_utf8mb4'^[0-9]{10}$'))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `12a_students`
--

LOCK TABLES `12a_students` WRITE;
/*!40000 ALTER TABLE `12a_students` DISABLE KEYS */;
INSERT INTO `12a_students` VALUES (11,1,'Thaun','tharun@gmail.com','rajesh','saranya','9898909897','6787898786','2025-02-15','12A_11','$2a$10$9KjMzKlOP.v8WJE/urVTIuHK7LA/8g1D45Ev9y080oenEjkk1AIaG'),(2,2,'Priya Sharma','priya@example.com','Suresh Sharma','Meena Sharma','9876543222','9123456777','2005-08-20','12A_2','$2a$10$XxYDDPurNNEY5UzW4YkvU.rjmczCDXLvVhmK6RhKkJm6F3/AnT52.'),(3,3,'Rahul Verma','rahul@example.com','Dinesh Verma','Kamla Verma','9876543333','9123456666','2005-07-10','12A_3','$2a$10$Uof732q6QCiebaEf0ZHOc.FEmboRniuzVuyrO5lCAbKjj3IL4KYbq'),(4,4,'Sneha Gupta','sneha@example.com','Pankaj Gupta','Neeta Gupta','9876543444','9123456555','2005-09-12','12A_4','$2a$10$jGetUqGuYYHtqmUYyrAIZOuLkYPhlx1mP6A13s7bQGiagElvPS6s6'),(5,5,'Vikas Singh','vikas@example.com','Arun Singh','Sunita Singh','9876543555','9123456444','2005-10-30','12A_5','$2a$10$DjC2fA47hLOHCWC/KXshzuqj2U29ikVoRpwaXyqci2Lz6KJYXkDiG'),(6,6,'Neha Reddy','neha@example.com','Shyam Reddy','Lakshmi Reddy','9876543666','9123456333','2005-12-01','12A_6','$2a$10$8rOBfnbRIFQeWi9aMpKLiudfimQzBnYZzXiBfWoUHlf.EkyPiHh0i'),(7,7,'Karan Patel','karan@example.com','Manoj Patel','Rekha Patel','9876543777','9123456222','2005-11-25','12A_7','$2a$10$C0WFeO.T5fnyMds6.SK9Q.9o4OV/QeF6mDDNRuD73YWUbLJzmO9eK'),(8,8,'Meera Joshi','meera@example.com','Mahesh Joshi','Savita Joshi','9876543888','9123456111','2005-05-18','12A_8','$2a$10$5NWBQTCGLtO4/NmiHB8QQuD4L/v7niMpvtbHBkpxeJmwwQIcpVCly'),(9,9,'Ankit Yadav','ankit@example.com','Vishal Yadav','Anita Yadav','9876543999','9123456000','2005-06-05','12A_9','$2a$10$YoRG6CNd9sqsWsjyaSYsEuFu/7bMOy5Aolp.bignl4TDlD9K6I13m'),(12,10,'Saran','saran.a@gmail.com','Karan','Navya','9890987890','7898789098','2025-02-27','12A_12','$2a$10$.C31fOwbK.TXNIIdrvnFN.FLzfWYVMVYpKwQehcpiIRE8UGfDGbU6'),(10,11,'Divya Mehta','divya@example.com','Naveen Mehta','Kiran Mehta','9876544000','9123456999','2005-07-07','12A_10','$2a$10$pVWoSmacybXEUyOFE7CgsuccF84W1oZNij1jC8ZLLrgSRTfvPrQtG');
/*!40000 ALTER TABLE `12a_students` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `9a_students`
--

DROP TABLE IF EXISTS `9a_students`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `9a_students` (
  `id` int NOT NULL AUTO_INCREMENT,
  `rollno` int NOT NULL,
  `name` varchar(100) NOT NULL,
  `DOB` date NOT NULL,
  `email` varchar(255) NOT NULL,
  `fathername` varchar(100) DEFAULT NULL,
  `mothername` varchar(100) DEFAULT NULL,
  `fathermno` varchar(15) DEFAULT NULL,
  `mothermno` varchar(15) DEFAULT NULL,
  `username` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`),
  UNIQUE KEY `username` (`username`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `9a_students`
--

LOCK TABLES `9a_students` WRITE;
/*!40000 ALTER TABLE `9a_students` DISABLE KEYS */;
INSERT INTO `9a_students` VALUES (2,1,'Aswin','2025-01-26','aswin0526as@gmail.com','Alaguchokkalingam','Sumathi','9176841369','9176130455','9A_2','$2a$10$w7NfTh3DTs9bA0pK779YCOrKFY9SpAhoC7TjhfGPXii108/WmTS7y'),(3,2,'harshan','2025-01-14','harshan@gmail.com','kanban','harshanna','9876567890','8767897656','9A_3','$2a$10$QwGVgZArMh5D9vSHIfZLkuW/ZVy8jXNaovx9U1Gwds1Rkqme3qYVu'),(4,3,'geeta','2025-01-16','geeta123@gmail.com','Harshan','Varshini','7867546789','7689875645','9A_4','$2a$10$Qzxvs/0bbYgaD4HQNkrKc.frN3ucSa8BSpaSdBqCnm2YRBXbooyG.'),(5,4,'abcd','2025-01-22','abcd@gmail.com','abcde','rgjdfw;','8798767890','8767898765','9A_5','$2a$10$84Zk8yKmXGDW3Ktu5t/aBeQScFRQwzLvAwwtKEbQQhDSCWezIc01S');
/*!40000 ALTER TABLE `9a_students` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `exam_midterm1_11a`
--

DROP TABLE IF EXISTS `exam_midterm1_11a`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `exam_midterm1_11a` (
  `id` int NOT NULL,
  `rollno` int NOT NULL,
  `name` varchar(255) DEFAULT NULL,
  `fathermno` varchar(10) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `totalMarks` float DEFAULT NULL,
  `passMarks` float DEFAULT NULL,
  `obtainedMarks` float DEFAULT NULL,
  `Tamil` int DEFAULT NULL,
  `English` int DEFAULT NULL,
  `Physics` int DEFAULT NULL,
  `Chemistry` int DEFAULT NULL,
  `Maths` int DEFAULT NULL,
  PRIMARY KEY (`rollno`),
  UNIQUE KEY `id` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `exam_midterm1_11a`
--

LOCK TABLES `exam_midterm1_11a` WRITE;
/*!40000 ALTER TABLE `exam_midterm1_11a` DISABLE KEYS */;
INSERT INTO `exam_midterm1_11a` VALUES (1,1,'Aarav Sharma','9898789878','aarav.sharma@gmail.com',500,50,338,90,30,98,23,97),(2,2,'Ishaan Verma','9856741230','ishaan.verma@example.com',500,50,308,95,60,40,23,90),(3,3,'Ananya Iyer','9845632178','ananya.iyer@example.com',500,50,402,34,90,90,90,98),(4,4,'Rohan Patel','9832145678','rohan@example.com',500,50,287,66,78,67,45,31),(5,5,'Priya Reddy','9823456710','priya.reddy@example.com',500,50,292,87,6,78,77,44),(6,6,'Vikram Nair','9812345678','vikram.nair@example.com',500,50,343,56,100,56,100,31),(7,7,'Sanya Malhotra','9801234567','sanya.malhotra@example.com',500,50,253,45,56,67,55,30),(8,8,'Arjun Das','9790123456','arjun.das@example.com',500,50,317,66,42,89,75,45),(9,9,'Meera Choudhary','9789012345','meera.choudhary@example.com',500,50,232,55,66,64,5,42),(10,10,'Rahul Yadav','9778901234','rahul.yadav@example.com',500,50,407,89,78,54,87,99),(11,11,'Kavya Joshi','9767890123','kavya.joshi@example.com',500,50,308,90,65,45,77,31),(12,12,'Yash Mehta','9756789012','yash.mehta@example.com',500,50,282,77,77,43,63,22),(13,13,'Pooja Srivastava','9745678901','pooja.srivastava@example.com',500,50,350,86,88,31,45,100),(14,14,'Aditya Kapoor','9734567890','aditya.kapoor@example.com',500,50,281,66,75,31,77,32),(15,15,'Sneha Saxena','9723456789','sneha.saxena@example.com',500,50,362,63,88,34,78,99),(16,16,'Manav Arora','9712345678','manav.arora@example.com',500,50,278,65,64,87,57,5),(17,17,'Neha Bansal','9701234567','neha.bansal@example.com',500,50,196,77,52,7,55,5),(18,18,'Rajat Tiwari','9690123456','rajat.tiwari@example.com',500,50,422,88,90,89,55,100),(19,19,'Divya Chauhan','9689012345','divya.chauhan@example.com',500,50,329,75,75,56,100,23),(20,20,'Nikhil Agrawal','9678901234','nikhil.agrawal@example.com',500,50,305,71,67,47,20,100),(21,21,'Tanya Mishra','9667890123','tanya.mishra@example.com',500,50,431,52,90,89,100,100),(22,22,'Varun Sethi','9656789012','varun.sethi@example.com',500,50,287,34,65,89,34,65),(23,23,'Aisha Khan','9645678901','aisha.khan@example.com',500,50,289,56,45,66,22,100),(24,24,'Harshit Pandey','9634567890','harshit.pandey@example.com',500,50,409,100,78,56,99,76),(25,25,'Sakshi Gupta','9623456789','sakshi.gupta@example.com',500,50,341,99,53,68,64,57),(26,26,'Abhinav Singh','9612345678','abhinav.singh@example.com',500,50,368,39,89,94,66,80),(27,27,'Riya Kapoor','9601234567','riya.kapoor@example.com',500,50,273,48,34,100,46,45),(28,28,'Jayant Bhardwaj','9590123456','jayant.b@example.com',500,50,308,87,78,84,24,35);
/*!40000 ALTER TABLE `exam_midterm1_11a` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `exam_midterm1_12a`
--

DROP TABLE IF EXISTS `exam_midterm1_12a`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `exam_midterm1_12a` (
  `id` int NOT NULL,
  `rollno` int NOT NULL,
  `name` varchar(255) DEFAULT NULL,
  `fathermno` varchar(10) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `totalMarks` float DEFAULT NULL,
  `passMarks` float DEFAULT NULL,
  `obtainedMarks` float DEFAULT NULL,
  `A` int DEFAULT NULL,
  `B` int DEFAULT NULL,
  `C` int DEFAULT NULL,
  `D` int DEFAULT NULL,
  PRIMARY KEY (`rollno`),
  UNIQUE KEY `id` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `exam_midterm1_12a`
--

LOCK TABLES `exam_midterm1_12a` WRITE;
/*!40000 ALTER TABLE `exam_midterm1_12a` DISABLE KEYS */;
INSERT INTO `exam_midterm1_12a` VALUES (11,1,'Thaun','9898909897','tharun@gmail.com',400,50,0,0,0,0,0),(2,2,'Priya Sharma','9876543222','priya@example.com',400,50,0,0,0,0,0),(3,3,'Rahul Verma','9876543333','rahul@example.com',400,50,0,0,0,0,0),(4,4,'Sneha Gupta','9876543444','sneha@example.com',400,50,0,0,0,0,0),(5,5,'Vikas Singh','9876543555','vikas@example.com',400,50,0,0,0,0,0),(6,6,'Neha Reddy','9876543666','neha@example.com',400,50,0,0,0,0,0),(7,7,'Karan Patel','9876543777','karan@example.com',400,50,0,0,0,0,0),(8,8,'Meera Joshi','9876543888','meera@example.com',400,50,0,0,0,0,0),(9,9,'Ankit Yadav','9876543999','ankit@example.com',400,50,0,0,0,0,0),(12,10,'Saran','9890987890','saran.a@gmail.com',400,50,0,0,0,0,0),(10,11,'Divya Mehta','9876544000','divya@example.com',400,50,0,0,0,0,0);
/*!40000 ALTER TABLE `exam_midterm1_12a` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `exam_midterm2_12a`
--

DROP TABLE IF EXISTS `exam_midterm2_12a`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `exam_midterm2_12a` (
  `id` int NOT NULL,
  `rollno` int NOT NULL,
  `name` varchar(255) DEFAULT NULL,
  `fathermno` varchar(10) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `totalMarks` float DEFAULT NULL,
  `passMarks` float DEFAULT NULL,
  `obtainedMarks` float DEFAULT NULL,
  `A` int DEFAULT NULL,
  `B` int DEFAULT NULL,
  PRIMARY KEY (`rollno`),
  UNIQUE KEY `id` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `exam_midterm2_12a`
--

LOCK TABLES `exam_midterm2_12a` WRITE;
/*!40000 ALTER TABLE `exam_midterm2_12a` DISABLE KEYS */;
INSERT INTO `exam_midterm2_12a` VALUES (11,1,'Thaun','9898909897','tharun@gmail.com',200,30,0,0,0),(2,2,'Priya Sharma','9876543222','priya@example.com',200,30,0,0,0),(3,3,'Rahul Verma','9876543333','rahul@example.com',200,30,0,0,0),(4,4,'Sneha Gupta','9876543444','sneha@example.com',200,30,0,0,0),(5,5,'Vikas Singh','9876543555','vikas@example.com',200,30,0,0,0),(6,6,'Neha Reddy','9876543666','neha@example.com',200,30,0,0,0),(7,7,'Karan Patel','9876543777','karan@example.com',200,30,0,0,0),(8,8,'Meera Joshi','9876543888','meera@example.com',200,30,0,0,0),(9,9,'Ankit Yadav','9876543999','ankit@example.com',200,30,0,0,0),(12,10,'Saran','9890987890','saran@gmail.com',200,30,0,0,0),(10,11,'Divya Mehta','9876544000','divya@example.com',200,30,0,0,0);
/*!40000 ALTER TABLE `exam_midterm2_12a` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `exam_midterm3_12a`
--

DROP TABLE IF EXISTS `exam_midterm3_12a`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `exam_midterm3_12a` (
  `id` int NOT NULL,
  `rollno` int NOT NULL,
  `name` varchar(255) DEFAULT NULL,
  `fathermno` varchar(10) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `totalMarks` float DEFAULT NULL,
  `passMarks` float DEFAULT NULL,
  `obtainedMarks` float DEFAULT NULL,
  `A` int DEFAULT NULL,
  `B` int DEFAULT NULL,
  `C` int DEFAULT NULL,
  `D` int DEFAULT NULL,
  `E` int DEFAULT NULL,
  PRIMARY KEY (`rollno`),
  UNIQUE KEY `id` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `exam_midterm3_12a`
--

LOCK TABLES `exam_midterm3_12a` WRITE;
/*!40000 ALTER TABLE `exam_midterm3_12a` DISABLE KEYS */;
INSERT INTO `exam_midterm3_12a` VALUES (11,1,'Thaun','9898909897','tharun@gmail.com',500,25,6,6,0,0,0,0),(2,2,'Priya Sharma','9876543222','priya@example.com',500,25,8,8,0,0,0,0),(3,3,'Rahul Verma','9876543333','rahul@example.com',500,25,0,0,0,0,0,0),(4,4,'Sneha Gupta','9876543444','sneha@example.com',500,25,0,0,0,0,0,0),(5,5,'Vikas Singh','9876543555','vikas@example.com',500,25,0,0,0,0,0,0),(6,6,'Neha Reddy','9876543666','neha@example.com',500,25,0,0,0,0,0,0),(7,7,'Karan Patel','9876543777','karan@example.com',500,25,0,0,0,0,0,0),(8,8,'Meera Joshi','9876543888','meera@example.com',500,25,0,0,0,0,0,0),(9,9,'Ankit Yadav','9876543999','ankit@example.com',500,25,0,0,0,0,0,0),(12,10,'Saran','9890987890','saran.a@gmail.com',500,25,0,0,0,0,0,0),(10,11,'Divya Mehta','9876544000','divya@example.com',500,25,0,0,0,0,0,0);
/*!40000 ALTER TABLE `exam_midterm3_12a` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `parentslogin`
--

DROP TABLE IF EXISTS `parentslogin`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `parentslogin` (
  `roll_no` int NOT NULL,
  `student_name` varchar(100) DEFAULT NULL,
  `class` varchar(10) DEFAULT NULL,
  `section` char(1) DEFAULT NULL,
  `username` varchar(50) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `fatherphn` varchar(15) DEFAULT NULL,
  `motherphn` varchar(15) DEFAULT NULL,
  PRIMARY KEY (`roll_no`),
  UNIQUE KEY `username` (`username`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `parentslogin`
--

LOCK TABLES `parentslogin` WRITE;
/*!40000 ALTER TABLE `parentslogin` DISABLE KEYS */;
INSERT INTO `parentslogin` VALUES (1,'Rohan Sharma','10','A','10A1','$2a$10$3Oo.lEGLe18rF28BtbsfTu/mg4ux4eL7tQMy8q8qreEYdravRUp8y','rohan.sharma@gmail.com','9876543210','9876543211'),(2,'Ananya Roy','9','B','9B2','$2a$10$yewCf9LkqcRJywGxUFESDOPcy0tWddN0YJXACq3sKOnHzSgqUsYWO','ananya.roy@gmail.com','9123456789','9123456790'),(3,'Karan Mehta','11','C','11C3','$2a$10$8Rz24dEQ2KzbayQxQ6amleo9TEwLL6qH.a2uLuUU2UjmKx7sPEkVe','karan.mehta@gmail.com','9987654321','9987654322'),(4,'Priya Singh','8','D','8D4','$2a$10$lSvgQYzVmHUB1f1Q02aln.1geRTFikVPEdFMXY9lnekc1tJg3SV3a','priya.singh@gmail.com','9345678901','9345678902'),(5,'Aditya Kumar','12','A','12A5','$2a$10$vm.UejPyeoZySoSoGDPZHeY2pjqbFisjH/5IUfSaNo0AIx6PxzMLW','aditya.kumar@gmail.com','9878901234','9878901235');
/*!40000 ALTER TABLE `parentslogin` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `teachers`
--

DROP TABLE IF EXISTS `teachers`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `teachers` (
  `id` int NOT NULL AUTO_INCREMENT,
  `CT_NAME` varchar(255) NOT NULL,
  `USERNAME` varchar(255) NOT NULL,
  `PASSWORD` varchar(255) NOT NULL,
  `ROLES` varchar(255) NOT NULL,
  `isAdmin` tinyint(1) NOT NULL DEFAULT '0',
  `classesHandled` varchar(255) DEFAULT NULL,
  `classSection` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `USERNAME` (`USERNAME`)
) ENGINE=InnoDB AUTO_INCREMENT=14 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `teachers`
--

LOCK TABLES `teachers` WRITE;
/*!40000 ALTER TABLE `teachers` DISABLE KEYS */;
INSERT INTO `teachers` VALUES (2,'meena','meena','$2a$10$RsIr9yG5RllqRQAQSm80OuV6dwGzcW4G9nY1mA8VpFlyYwjorHi0W','Teacher',0,'10A,10B,10C',NULL),(3,'Aswin','Aswin','$2a$10$..OhIrk9B3tTWkCnuO3cAOjbEyJE8zobinrx5oNS3.PJTcQshUV5.','ClassTeacher',1,'12A,12B,12C','12A'),(4,'Mani','Nithya','$2a$10$5/hnICn3Oy0PUPjt1InkfewrMcW9UEpW2yJskV4Qww/zEgzG9Vory','Principal',1,NULL,NULL),(5,'Naveen','Naveen','$2a$10$J.LfpuJYxrRQo1xdmtrPqe0pTSWM//sARmNnZ8NkMW0X7xfXJMgyq','Teacher',0,'10A,10B,12A',NULL),(6,'Arjun','Arjun','$2a$10$ayHqy9e455mz7vahjyamRuazSz8wXkYCOQ6cnq4RglWmBqrYnT75u','ClassTeacher',1,'9A,9B','9A'),(8,'Danish','Danish','$2a$10$ND2dTEveV266LzEUWwRVTuSI5IHBmMc0RzhBKTy1csjlgKHjP0IiS','ClassTeacher',1,'10A,10B','10A'),(9,'Bhuvan','Bhuvan','$2a$10$tSa9/Phey0wgK/reIQ69JO1kmBqAmrYSZ8z1pKR4G7p.Gtjfi8DdW','Teacher',0,'8A,9A',NULL),(10,'Nirlesh','Nirlesh','$2a$10$7a2Si3fwgk9cz/ApNPZcz.b6NBqWf2EcellKFruKAXlFLHAQnXCG.','Teacher',0,'6A,6B',NULL),(11,'Sharma','Sharma','$2a$10$1uAXzTrRdXlK9sGst1G/i.HwRs282HuMYW3/VXxw.ctnt5FmCZTxW','ClassTeacher',1,'11A,12A','11A'),(12,'Saranya','Saranya','$2a$10$z97YullFbJCcfOGMTOaUV.aj24aPanIOHOVkwOaEAUxkjx0ncHtYK','Teacher',0,'11A,12A,10A',NULL),(13,'Karan','Karan','$2a$10$FxyNkTef5ynz71Ma0AcJueB9lCPrTfJ2raI1qKoYhniuZ76qVf9pi','ClassTeacher',0,'2A,2B','2A');
/*!40000 ALTER TABLE `teachers` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-11-08 22:38:25
