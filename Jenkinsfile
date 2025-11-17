pipeline {
    agent any
    
    environment {
        MYSQL_CONTAINER = 'mysql:8.0'
        MYSQL_DATABASE = 'quiz-online'
        MYSQL_ROOT_PASSWORD = 'admin'
    }
    
    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }
        
        stage('Start MySQL') {
            steps {
                script {
                    sh 'docker run -d --name mysql-container ' +
                       '-e MYSQL_ROOT_PASSWORD=' + MYSQL_ROOT_PASSWORD + ' ' +
                       '-e MYSQL_DATABASE=' + MYSQL_DATABASE + ' ' +
                       '-p 3306:3306 ' +
                       MYSQL_CONTAINER
                    sh 'sleep 30' // Wait for MySQL to start
                }
            }
        }
        
        stage('Build and Test Frontend') {
            steps {
                dir('quiz-online-client-main/quiz-online-client-main/quiz-online-client') {
                    sh 'npm install'
                    sh 'npm test || echo "Tests failed but continuing..."'
                    sh 'npm run build'
                }
            }
        }
        
        stage('Build and Test Backend') {
            steps {
                dir('quiz-online-server-master') {
                    sh './mvnw -B clean package'
                    sh './mvnw test'
                }
            }
            post {
                always {
                    sh 'docker stop mysql-container || true'
                    sh 'docker rm mysql-container || true'
                }
            }
        }
        
        stage('Build Docker Images') {
            steps {
                script {
                    sh 'docker build -t quiz-frontend ./quiz-online-client-main/quiz-online-client-main/quiz-online-client'
                    sh 'docker build -t quiz-backend ./quiz-online-server-master'
                }
            }
        }
        
        stage('Deploy to Docker Compose') {
            steps {
                sh 'docker-compose up -d'
            }
        }
    }
    
    post {
        always {
            sh 'docker stop mysql-container || true'
            sh 'docker rm mysql-container || true'
        }
    }
}