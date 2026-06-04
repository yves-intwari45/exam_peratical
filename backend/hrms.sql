-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Jun 03, 2026 at 05:25 PM
-- Server version: 10.4.28-MariaDB
-- PHP Version: 8.1.17

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `hrms`
--

-- --------------------------------------------------------

--
-- Table structure for table `department`
--

CREATE TABLE `department` (
  `DepartID` int(11) NOT NULL,
  `DepartName` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `department`
--

INSERT INTO `department` (`DepartID`, `DepartName`) VALUES
(1, 'Human Resource'),
(2, 'Finance'),
(8, 'System Administrator'),
(10, 'management'),
(12, 'Sales Officer'),
(13, 'software engenier'),
(14, 'Full-Stack development');

-- --------------------------------------------------------

--
-- Table structure for table `employee`
--

CREATE TABLE `employee` (
  `EmpID` int(11) NOT NULL,
  `EmpFirstName` varchar(50) NOT NULL,
  `EmpLastName` varchar(50) NOT NULL,
  `EmpGender` varchar(10) DEFAULT NULL,
  `EmpDateOfBirth` date DEFAULT NULL,
  `EmpEmail` varchar(100) DEFAULT NULL,
  `EmpTelephone` varchar(20) DEFAULT NULL,
  `EmpAddress` varchar(255) DEFAULT NULL,
  `EmpHireDate` date DEFAULT NULL,
  `EmpStatus` enum('on leave','left','blacklisted','deceased','on mission') DEFAULT NULL,
  `DepartID` int(11) DEFAULT NULL,
  `PosID` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `employee`
--

INSERT INTO `employee` (`EmpID`, `EmpFirstName`, `EmpLastName`, `EmpGender`, `EmpDateOfBirth`, `EmpEmail`, `EmpTelephone`, `EmpAddress`, `EmpHireDate`, `EmpStatus`, `DepartID`, `PosID`) VALUES
(1, 'arsene ', 'uwishatse', 'Male', '1990-05-09', 'john@example.com', '0788000001', 'Kigali', '2023-01-09', 'on leave', 1, 1),
(2, 'Alice', 'Smith', 'Female', '1995-08-20', 'alice@example.com', '0788000002', 'Kigali', '2022-04-15', 'on mission', 2, 2),
(6, 'brayan', 'nahumu', 'male', '2026-06-19', 'nahumu@gmail.com', '0784648883', 'kigali', '2026-06-24', 'on leave', 8, 5),
(8, 'ishimwe ', 'ornella', 'Female', '2026-06-25', 'ishimwe@gmail.com', '078800393', 'kigali', '2026-06-09', 'on mission', 13, 6);

-- --------------------------------------------------------

--
-- Table structure for table `positions`
--

CREATE TABLE `positions` (
  `PosID` int(11) NOT NULL,
  `PosName` varchar(100) NOT NULL,
  `RequiredQualification` varchar(200) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `positions`
--

INSERT INTO `positions` (`PosID`, `PosName`, `RequiredQualification`) VALUES
(1, 'Manager', 'Bachelor Degree'),
(2, 'Accountant', 'Accounting Degree'),
(3, 'Sales Officer', 'Diploma'),
(4, 'Procurement Officer', 'Bachelor Degree'),
(5, 'System Administrator', 'Computer Science Degree'),
(6, 'enginerr', 'masters');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `UserID` int(11) NOT NULL,
  `UserName` varchar(50) NOT NULL,
  `Password` varchar(255) NOT NULL,
  `EmpID` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`UserID`, `UserName`, `Password`, `EmpID`) VALUES
(1, 'admin', 'admin123', 1),
(2, 'alice', 'alice123', 2);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `department`
--
ALTER TABLE `department`
  ADD PRIMARY KEY (`DepartID`);

--
-- Indexes for table `employee`
--
ALTER TABLE `employee`
  ADD PRIMARY KEY (`EmpID`),
  ADD KEY `fk_employee_department` (`DepartID`),
  ADD KEY `fk_employee_position` (`PosID`);

--
-- Indexes for table `positions`
--
ALTER TABLE `positions`
  ADD PRIMARY KEY (`PosID`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`UserID`),
  ADD UNIQUE KEY `UserName` (`UserName`),
  ADD UNIQUE KEY `EmpID` (`EmpID`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `department`
--
ALTER TABLE `department`
  MODIFY `DepartID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;

--
-- AUTO_INCREMENT for table `employee`
--
ALTER TABLE `employee`
  MODIFY `EmpID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT for table `positions`
--
ALTER TABLE `positions`
  MODIFY `PosID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `UserID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `employee`
--
ALTER TABLE `employee`
  ADD CONSTRAINT `fk_employee_department` FOREIGN KEY (`DepartID`) REFERENCES `department` (`DepartID`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_employee_position` FOREIGN KEY (`PosID`) REFERENCES `positions` (`PosID`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `users`
--
ALTER TABLE `users`
  ADD CONSTRAINT `fk_users_employee` FOREIGN KEY (`EmpID`) REFERENCES `employee` (`EmpID`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
