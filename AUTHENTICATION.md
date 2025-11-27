# Authentication System Documentation

## Overview

This document explains how to use the newly implemented JWT-based authentication system with role-based access control in the Quiz Online application.

## Features Implemented

1. **JWT Authentication**: Secure token-based authentication
2. **Role-Based Access Control**: Different permissions for USER and ADMIN roles
3. **Protected Routes**: Frontend routes that require authentication
4. **Docker Image Pushing**: GitHub Actions workflow to build and push images to Docker Hub

## Backend Authentication Endpoints

### 1. User Registration
```
POST /api/auth/signup
```
**Request Body:**
```json
{
  "username": "string",
  "email": "string",
  "password": "string",
  "roles": ["USER"] or ["ADMIN"] or ["USER", "ADMIN"]
}
```

### 2. User Login
```
POST /api/auth/signin
```
**Request Body:**
```json
{
  "username": "string",
  "password": "string"
}
```
**Response:**
```json
{
  "token": "eyJhbGciOiJIUzUxMiJ9...",
  "tokenType": "Bearer",
  "username": "string",
  "roles": ["USER"]
}
```

## Role-Based Access Control

### Public Endpoints (No Authentication Required)
- `GET /api/quizzes/all-questions`
- `GET /api/quizzes/question/{id}`
- `GET /api/quizzes/subjects`
- `GET /api/quizzes/quiz/fetch-questions-for-user`

### Admin Endpoints (Require ADMIN Role)
- `POST /api/quizzes/create-new-question`
- `PUT /api/quizzes/question/{id}/update`
- `DELETE /api/quizzes/question/{id}/delete`

## Frontend Authentication Components

### 1. Login Component
Located at `/src/components/auth/Login.jsx`
- Handles user authentication
- Stores JWT token in localStorage
- Redirects to admin dashboard upon successful login

### 2. Register Component
Located at `/src/components/auth/Register.jsx`
- Allows new user registration
- Supports USER and ADMIN role selection

### 3. ProtectedRoute Component
Located at `/src/components/auth/ProtectedRoute.jsx`
- Wraps protected routes
- Checks authentication status and roles
- Redirects unauthenticated users to login

## How to Use

### 1. Register a New User
1. Navigate to `/register`
2. Fill in username, email, password
3. Select desired roles (USER, ADMIN, or both)
4. Submit the form

### 2. Login
1. Navigate to `/login`
2. Enter username and password
3. Submit the form
4. Upon successful authentication, you'll be redirected to the admin dashboard

### 3. Access Protected Routes
- The application automatically protects admin routes
- Users without ADMIN role will be redirected to the homepage
- Logout clears the authentication token

## GitHub Actions Docker Image Pushing

The GitHub Actions workflow now includes automatic building and pushing of Docker images to Docker Hub:

### Required Secrets
Set these secrets in your GitHub repository settings:
- `DOCKERHUB_USERNAME`: Your Docker Hub username
- `DOCKERHUB_TOKEN`: Your Docker Hub access token

### Images Created
- `{DOCKERHUB_USERNAME}/quiz-online-backend:latest`
- `{DOCKERHUB_USERNAME}/quiz-online-frontend:latest`

## Testing

### Backend Tests
Unit tests for authentication are located in:
`/quiz-online-server-master/src/test/java/com/dailycodework/quizonline/controller/AuthControllerTest.java`

### Running Tests
```bash
cd quiz-online-server-master
./mvnw test
```

## Security Considerations

1. Passwords are hashed using BCrypt
2. JWT tokens are signed with a secure key
3. Tokens expire after 24 hours
4. CORS is configured for localhost development
5. Role-based access control prevents unauthorized access

## Troubleshooting

### Common Issues

1. **Login fails with "401 Unauthorized"**
   - Check username and password
   - Ensure user exists in the database

2. **"Access Denied" on admin pages**
   - Verify user has ADMIN role
   - Check JWT token validity

3. **GitHub Actions failing to push images**
   - Verify DOCKERHUB_USERNAME and DOCKERHUB_TOKEN secrets are set
   - Check Docker Hub credentials

### Debugging Tips

1. Check browser console for JavaScript errors
2. Inspect Network tab for API request responses
3. Verify localStorage contains user token after login
4. Check backend logs for authentication errors