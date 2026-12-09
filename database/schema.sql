-- MySQL 8.0 Schema for Rohit Gaikwad Data Analyst Portfolio
CREATE DATABASE IF NOT EXISTS rohit_portfolio CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE rohit_portfolio;

CREATE TABLE IF NOT EXISTS admin_users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS portfolio_profile (
    id INT PRIMARY KEY,
    full_name VARCHAR(120) NOT NULL,
    headline VARCHAR(255) NOT NULL,
    subtitle VARCHAR(255) NOT NULL,
    role_title VARCHAR(255) NOT NULL,
    location VARCHAR(150) NOT NULL,
    email VARCHAR(150) NOT NULL,
    github_url VARCHAR(255) NOT NULL,
    linkedin_url VARCHAR(255) NOT NULL,
    summary TEXT NOT NULL,
    career_objective TEXT NOT NULL,
    education_json TEXT NOT NULL,
    experience_json TEXT NOT NULL,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS projects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    category VARCHAR(100) NOT NULL,
    image_url VARCHAR(500) NOT NULL,
    gallery_images_json TEXT NOT NULL,
    description TEXT NOT NULL,
    business_problem TEXT NOT NULL,
    objectives_json TEXT NOT NULL,
    technologies_json TEXT NOT NULL,
    key_features_json TEXT NOT NULL,
    insights_outcomes_json TEXT NOT NULL,
    github_url VARCHAR(500) DEFAULT '',
    linkedin_url VARCHAR(500) DEFAULT '',
    live_url VARCHAR(500) DEFAULT '',
    has_interactive_chart TINYINT(1) DEFAULT 0,
    display_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS skills (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    category VARCHAR(100) NOT NULL,
    proficiency INT NOT NULL DEFAULT 80,
    icon_key VARCHAR(60) DEFAULT 'code',
    display_order INT DEFAULT 0
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS certifications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(220) NOT NULL,
    issuer VARCHAR(180) NOT NULL,
    issue_date VARCHAR(100) NOT NULL,
    credential_id VARCHAR(120) DEFAULT '',
    description TEXT NOT NULL,
    file_url VARCHAR(500) DEFAULT '',
    file_type VARCHAR(30) DEFAULT 'pdf',
    linkedin_url VARCHAR(500) DEFAULT '',
    github_url VARCHAR(500) DEFAULT '',
    category VARCHAR(80) DEFAULT 'Certification',
    display_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS resumes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    filename VARCHAR(255) NOT NULL,
    file_url VARCHAR(500) NOT NULL,
    file_size INT DEFAULT 0,
    is_active TINYINT(1) DEFAULT 1,
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS contact_messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(150) NOT NULL,
    email VARCHAR(180) NOT NULL,
    subject VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    is_read TINYINT(1) DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;
