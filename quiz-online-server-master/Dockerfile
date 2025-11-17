# Use OpenJDK 17 as base image
FROM eclipse-temurin:17-jdk-alpine

# Set working directory
WORKDIR /app

# Copy the JAR file (we'll build it during Docker build)
COPY . .

# Expose port 9192
EXPOSE 9192

# Build the application
RUN apk add --no-cache maven
RUN ./mvnw clean package -DskipTests

# Run the application
ENTRYPOINT ["java", "-jar", "target/quiz-online-0.0.1-SNAPSHOT.jar"]