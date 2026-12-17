# Smart Education Management System

Web application that manages free skill-based classes (Dance, Yoga,
Silambam, Music, Karate) for underprivileged children.

Roles: Admin, Volunteer, Parent (JWT authentication)

---

## Backend

Spring Boot REST API.

### Features
- JWT authentication with three roles
- Passwords stored with BCrypt hashing
- Student registration by parents and approval by admin
- Volunteer verification by admin
- Class creation and volunteer assignment
- Class enrollment and unenrollment
- Date-wise attendance marking (Present / Absent)

### Tech Stack
Java 17, Spring Boot 3.2, Spring Security (JWT), Spring Data JPA
(Hibernate), MySQL 8, Maven

### Run
1. Install Java 17, Maven and MySQL 8
2. Create the database: CREATE DATABASE smart_edu;
3. Set your own MySQL username, password and JWT secret in
   src/main/resources/application.properties
4. Run: mvn spring-boot:run
5. API runs at http://localhost:8080

---

## Frontend

ReactJS web app with separate dashboards for each role.

### Features
- Role-based login
- Admin: approve students, verify volunteers, create classes
- Volunteer: view assigned classes and students, mark attendance
- Parent: register children, enroll them in classes

### Tech Stack
ReactJS, React Router, Axios

### Run
1. Start the backend first (http://localhost:8080)
2. npm install
3. npm start
4. Open http://localhost:3000
