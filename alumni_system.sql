-- Create the database
CREATE DATABASE IF NOT EXISTS alumni_system;
USE alumni_system;

-- ROLES TABLE
CREATE TABLE roles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    role_name VARCHAR(50) NOT NULL
);

-- DEPARTMENTS TABLE
CREATE TABLE departments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- USERS TABLE
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    department_id INT,
    employee_number VARCHAR(50),
    name VARCHAR(100) NOT NULL,
    address VARCHAR(255),
    email VARCHAR(100) UNIQUE,
    is_verified BOOLEAN DEFAULT FALSE,
    password VARCHAR(255) NOT NULL,
    otp VARCHAR(10),
    role_id INT,
    photo VARCHAR(255),
    is_archive BOOLEAN DEFAULT FALSE,
    remember_token VARCHAR(100),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    avatar VARCHAR(255),
    dark_mode BOOLEAN DEFAULT FALSE,
    messenger_color VARCHAR(50),
    FOREIGN KEY (department_id) REFERENCES departments(id),
    FOREIGN KEY (role_id) REFERENCES roles(id)
);

-- ALUMNI TABLE
CREATE TABLE alumni (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    first_name VARCHAR(50),
    last_name VARCHAR(50),
    middle_name VARCHAR(50),
    birthdate DATE,
    sex VARCHAR(10),
    contact_number VARCHAR(20),
    address VARCHAR(255),
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- ANNOUNCEMENTS TABLE
CREATE TABLE announcements (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    content TEXT,
    posted_by INT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (posted_by) REFERENCES users(id)
);

-- POSITION TABLE
CREATE TABLE position (
    id INT AUTO_INCREMENT PRIMARY KEY,
    alumni_id INT,
    job_title VARCHAR(100),
    company_name VARCHAR(100),
    industry VARCHAR(100),
    employment_status VARCHAR(50),
    start_date DATE,
    end_date DATE,
    FOREIGN KEY (alumni_id) REFERENCES alumni(id)
);

-- ACADEMICS TABLE
CREATE TABLE academics (
    id INT AUTO_INCREMENT PRIMARY KEY,
    alumni_id INT,
    degree VARCHAR(100),
    major VARCHAR(100),
    year_graduated YEAR,
    honors_awarded VARCHAR(255),
    FOREIGN KEY (alumni_id) REFERENCES alumni(id)
);

-- SURVEY TABLE
CREATE TABLE survey (
    id INT AUTO_INCREMENT PRIMARY KEY,
    alumni_id INT,
    employment_status VARCHAR(50),
    job_title VARCHAR(100),
    company_name VARCHAR(100),
    industry VARCHAR(100),
    monthly_income DECIMAL(10,2),
    relevance_of_degree TEXT,
    further_study TEXT,
    skills_learned TEXT,
    challenges_faced TEXT,
    feedback TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (alumni_id) REFERENCES alumni(id)
);
-- EVENTS TABLE
CREATE TABLE events (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    date DATE NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);


-- INSERT ROLES
INSERT INTO roles (role_name) VALUES
('alumni'),
('registrar'),
('jobPlacementOfficer'),
('alumniAssociationOfficer');

-- INSERT DEPARTMENTS
INSERT INTO departments (name, description) VALUES
('Computer Science', 'Department of Computer Science'),
('Business Administration', 'Department of Business Administration'),
('Engineering', 'Department of Engineering'),
('Education', 'Department of Education'),
('Arts', 'Department of Arts');

-- INSERT USERS
INSERT INTO users (department_id, employee_number, name, address, email, is_verified, password, otp, role_id, photo, is_archive, remember_token, avatar, dark_mode, messenger_color)
VALUES
-- USERS with bcrypt-hashed passwords and plain password comments
INSERT INTO users (department_id, employee_number, name, address, email, is_verified, password, otp, role_id, photo, is_archive, remember_token, avatar, dark_mode, messenger_color)
VALUES
INSERT INTO users (department_id, employee_number, name, address, email, is_verified, password, otp, role_id, photo, is_archive, remember_token, avatar, dark_mode, messenger_color)
VALUES
-- password: hashedpassword1
(1, 'EMP001', 'Alice Smith', '123 Main St', 'alice@example.com', 1, '$2b$10$GGPzijSZqNyiUhlXdJOKXuo21hh0c5Tn6FFzX5YdpXfH3h62xqWqW', '123456', 1, 'alice.jpg', 0, 'token1', 'avatar1.png', 0, 'blue'),

-- password: hashedpassword2
(2, 'EMP002', 'Bob Johnson', '456 Oak Ave', 'bob@example.com', 1, '$2b$10$ZyNkT1tfsH6fAoEQxsohUOVeEiEdkJZRXpm2gfqp3osMyAobODbDK', '654321', 2, 'bob.jpg', 0, 'token2', 'avatar2.png', 1, 'green'),

-- password: hashedpassword3
(3, 'EMP003', 'Carol Lee', '789 Pine Rd', 'carol@example.com', 0, '$2b$10$gRRZy5dX3aZFx3QoygCHne8PDB4y5F5fkaGOzOOkWwv/0WIBXxLJW', '111222', 3, 'carol.jpg', 0, 'token3', 'avatar3.png', 0, 'red'),

-- password: hashedpassword4
(4, 'EMP004', 'David Kim', '321 Maple St', 'david@example.com', 1, '$2b$10$yJYkq6tUNN5HgUmCZuS3UeMJPNE0D2nKOf2H.BOpGeZ5aivhqMsL.', '333444', 4, 'david.jpg', 0, 'token4', 'avatar4.png', 1, 'yellow'),

-- password: hashedpassword5
(5, 'EMP005', 'Eva Brown', '654 Cedar Ave', 'eva@example.com', 0, '$2b$10$vsP8xVhtkuZyB94vlZWl5umAVqk67mFVZVL01mDAwzKoU/aq0qAXG', '555666', 1, 'eva.jpg', 0, 'token5', 'avatar5.png', 0, 'purple');

-- INSERT ALUMNI
INSERT INTO alumni (user_id, first_name, last_name, middle_name, birthdate, sex, contact_number, address)
VALUES
(1, 'Alice', 'Smith', 'Marie', '1990-01-01', 'Female', '09171234567', '123 Main St'),
(2, 'Bob', 'Johnson', 'Lee', '1989-05-12', 'Male', '09181234567', '456 Oak Ave'),
(3, 'Carol', 'Lee', 'Ann', '1991-07-23', 'Female', '09191234567', '789 Pine Rd'),
(4, 'David', 'Kim', 'James', '1992-09-15', 'Male', '09201234567', '321 Maple St'),
(5, 'Eva', 'Brown', 'Grace', '1993-11-30', 'Female', '09211234567', '654 Cedar Ave');

-- INSERT ANNOUNCEMENTS
INSERT INTO announcements (title, content, posted_by)
VALUES
('Welcome Event', 'Join us for the welcome event!', 1),
('Alumni Meetup', 'Annual alumni meetup scheduled.', 2),
('Job Fair', 'Upcoming job fair for graduates.', 3),
('Seminar', 'Attend our latest seminar.', 4),
('Survey', 'Please participate in our survey.', 5);

-- INSERT POSITIONS
INSERT INTO position (alumni_id, job_title, company_name, industry, employment_status, start_date, end_date)
VALUES
(1, 'Software Engineer', 'TechCorp', 'IT', 'Employed', '2015-06-01', NULL),
(2, 'Business Analyst', 'BizGroup', 'Business', 'Employed', '2016-08-15', NULL),
(3, 'Civil Engineer', 'BuildIt', 'Engineering', 'Employed', '2017-09-10', NULL),
(4, 'Teacher', 'LearnWell', 'Education', 'Employed', '2018-01-20', NULL),
(5, 'Artist', 'ArtHouse', 'Arts', 'Employed', '2019-03-05', NULL);

-- INSERT ACADEMICS
INSERT INTO academics (alumni_id, degree, major, year_graduated, honors_awarded)
VALUES
(1, 'BS Computer Science', 'Computer Science', 2012, 'Cum Laude'),
(2, 'BS Business Admin', 'Business Administration', 2011, 'Magna Cum Laude'),
(3, 'BS Civil Engineering', 'Civil Engineering', 2013, 'Summa Cum Laude'),
(4, 'BS Education', 'Education', 2014, 'Cum Laude'),
(5, 'BA Fine Arts', 'Fine Arts', 2015, 'Honorable Mention');

-- INSERT SURVEYS
INSERT INTO survey (alumni_id, employment_status, job_title, company_name, industry, monthly_income, relevance_of_degree, further_study, skills_learned, challenges_faced, feedback)
VALUES
(1, 'Employed', 'Software Engineer', 'TechCorp', 'IT', 50000.00, 'Very relevant', 'None', 'Programming, teamwork', 'Keeping up with tech', 'Great experience!'),
(2, 'Employed', 'Business Analyst', 'BizGroup', 'Business', 45000.00, 'Relevant', 'MBA', 'Analysis, communication', 'Job market competition', 'Helpful curriculum.'),
(3, 'Employed', 'Civil Engineer', 'BuildIt', 'Engineering', 48000.00, 'Relevant', 'None', 'Project management', 'Field work challenges', 'Good support from faculty.'),
(4, 'Employed', 'Teacher', 'LearnWell', 'Education', 40000.00, 'Somewhat relevant', 'MA Education', 'Teaching, patience', 'Classroom management', 'Valuable training.'),
(5, 'Employed', 'Artist', 'ArtHouse', 'Arts', 35000.00, 'Very relevant', 'Workshops', 'Creativity, design', 'Finding clients', 'Loved the program.');
INSERT INTO events (title, description, date)
VALUES
('Alumni Night 2024', 'An evening to celebrate our alumni.', '2024-12-01'),
('Fundraiser Gala', 'Help us raise funds for scholarships.', '2024-10-20');
