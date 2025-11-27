# Quiz Online Application

A full-stack quiz application built with React (Frontend), Spring Boot (Backend), and MySQL (Database).

## Features

- CRUD operations for quiz questions
- JWT-based authentication with role-based access control
- Docker containerization for easy deployment
- Kubernetes deployment support
- Ansible automation for infrastructure management
- CI/CD pipeline with GitHub Actions
- Automatic Docker image building and pushing to Docker Hub

- CRUD operations for quiz questions
- JWT-based authentication with role-based access control
- Docker containerization for easy deployment
- Kubernetes deployment support
- Ansible automation for infrastructure management
- CI/CD pipeline with GitHub Actions
- Automatic Docker image building and pushing to Docker Hub

## Project Structure

```
quiz-online/
├── quiz-online-client-main/     # React Frontend
├── quiz-online-server-master/   # Spring Boot Backend
├── docker-compose.yml           # Docker Compose configuration
├── Jenkinsfile                  # Jenkins CI/CD pipeline
├── .github/workflows/ci-cd.yml  # GitHub Actions CI/CD pipeline
└── aws-deploy.sh                # AWS deployment script
```

## Local Deployment with Docker Compose

### Prerequisites
- Docker and Docker Compose installed

### Steps
1. Clone the repository
2. Navigate to the project root directory
3. Run the following command:
   ```bash
   docker-compose up -d
   ```

### Access the Application
- Frontend: http://localhost
- Backend API: http://localhost:9192/api/quizzes/all-questions

## Authentication

The application now includes JWT-based authentication with role-based access control:

- Public endpoints (accessible without authentication):
  - `GET /api/quizzes/all-questions`
  - `GET /api/quizzes/question/{id}`
  - `GET /api/quizzes/subjects`
  - `GET /api/quizzes/quiz/fetch-questions-for-user`

- Protected endpoints (require ADMIN role):
  - `POST /api/quizzes/create-new-question`
  - `PUT /api/quizzes/question/{id}/update`
  - `DELETE /api/quizzes/question/{id}/delete`

### Authentication Endpoints

- `POST /api/auth/signup` - Register a new user
- `POST /api/auth/signin` - Authenticate and receive JWT token

## CI/CD Pipeline

### GitHub Actions
The project includes a GitHub Actions workflow that:
1. Builds and tests the frontend
2. Builds and tests the backend
3. Builds and pushes Docker images to Docker Hub
4. Deploys the application (when merged to main branch)

To enable Docker image pushing to Docker Hub, you need to set the following secrets in your GitHub repository:
- `DOCKERHUB_USERNAME` - Your Docker Hub username
- `DOCKERHUB_TOKEN` - Your Docker Hub access token

### Jenkins
The project also includes a Jenkinsfile for Jenkins CI/CD pipeline.

## AWS Deployment

To deploy the application to AWS:
1. Ensure you have AWS CLI configured
2. Have an SSH key pair for EC2 access
3. Run the aws-deploy.sh script:
   ```bash
   ./aws-deploy.sh
   ```

## Manual Local Development Setup

### Backend (Spring Boot)
1. Install Java 17 and Maven
2. Update `application.properties` with your MySQL credentials
3. Run the application:
   ```bash
   cd quiz-online-server-master
   ./mvnw spring-boot:run
   ```

### Frontend (React)
1. Install Node.js (v18+) and npm
2. Install dependencies:
   ```bash
   cd quiz-online-client-main/quiz-online-client-main/quiz-online-client
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## Authentication

For information about the authentication system, see [AUTHENTICATION.md](AUTHENTICATION.md)

## API Endpoints

### Quiz Management

- `POST /api/quizzes/create-new-question` - Create a new question (ADMIN only)
- `GET /api/quizzes/all-questions` - Get all questions (Public)
- `GET /api/quizzes/question/{id}` - Get a question by ID (Public)
- `PUT /api/quizzes/question/{id}/update` - Update a question (ADMIN only)
- `DELETE /api/quizzes/question/{id}/delete` - Delete a question (ADMIN only)
- `GET /api/quizzes/subjects` - Get all subjects (Public)
- `GET /api/quizzes/quiz/fetch-questions-for-user` - Get random questions for quiz (Public)

### Authentication

- `POST /api/auth/signup` - Register a new user (Public)
- `POST /api/auth/signin` - Authenticate and receive JWT token (Public)

## Docker Images

The project uses multi-stage Docker builds:
- Frontend: Node.js builder → Nginx server
- Backend: Maven builder → OpenJDK runner