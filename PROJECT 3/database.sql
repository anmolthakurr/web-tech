-- Run this once in phpMyAdmin (Import tab).
CREATE DATABASE IF NOT EXISTS gcet_website CHARACTER SET utf8mb4;
USE gcet_website;

CREATE TABLE IF NOT EXISTS admissions (
    id            INT AUTO_INCREMENT PRIMARY KEY,
    student_name  VARCHAR(100) NOT NULL,
    roll_number   VARCHAR(20)  NOT NULL UNIQUE,
    email         VARCHAR(100) NOT NULL,
    dob           DATE         NOT NULL,
    mobile        CHAR(10)     NOT NULL,
    gender        VARCHAR(10)  NOT NULL,
    course        VARCHAR(10)  NOT NULL,
    hobbies       VARCHAR(200) NOT NULL DEFAULT '',
    address       VARCHAR(500) NOT NULL,
    created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
