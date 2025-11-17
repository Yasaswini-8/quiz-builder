#!/bin/bash

# AWS Deployment Script for Quiz Online Application
# This script deploys the Docker Compose application to an AWS EC2 instance

# Prerequisites:
# 1. AWS CLI installed and configured
# 2. SSH key pair for EC2 access
# 3. Docker and Docker Compose installed on the local machine

set -e  # Exit on any error

# Configuration
AWS_REGION="us-east-1"
INSTANCE_TYPE="t3.medium"
KEY_PAIR_NAME="quiz-app-key"
SECURITY_GROUP_NAME="quiz-app-sg"
AMI_ID="ami-0c02fb55956c7d316"  # Amazon Linux 2
PROJECT_DIR="$(pwd)"

echo "Starting AWS deployment..."

# Create security group
echo "Creating security group..."
SECURITY_GROUP_ID=$(aws ec2 create-security-group \
    --group-name $SECURITY_GROUP_NAME \
    --description "Security group for Quiz Online application" \
    --region $AWS_REGION \
    --output text \
    --query 'GroupId')

# Add rules to security group
echo "Adding security group rules..."
aws ec2 authorize-security-group-ingress \
    --group-id $SECURITY_GROUP_ID \
    --protocol tcp \
    --port 22 \
    --cidr 0.0.0.0/0 \
    --region $AWS_REGION

aws ec2 authorize-security-group-ingress \
    --group-id $SECURITY_GROUP_ID \
    --protocol tcp \
    --port 80 \
    --cidr 0.0.0.0/0 \
    --region $AWS_REGION

aws ec2 authorize-security-group-ingress \
    --group-id $SECURITY_GROUP_ID \
    --protocol tcp \
    --port 9192 \
    --cidr 0.0.0.0/0 \
    --region $AWS_REGION

aws ec2 authorize-security-group-ingress \
    --group-id $SECURITY_GROUP_ID \
    --protocol tcp \
    --port 3306 \
    --cidr 0.0.0.0/0 \
    --region $AWS_REGION

# Launch EC2 instance
echo "Launching EC2 instance..."
INSTANCE_ID=$(aws ec2 run-instances \
    --image-id $AMI_ID \
    --count 1 \
    --instance-type $INSTANCE_TYPE \
    --key-name $KEY_PAIR_NAME \
    --security-group-ids $SECURITY_GROUP_ID \
    --region $AWS_REGION \
    --output text \
    --query 'Instances[0].InstanceId')

echo "Instance ID: $INSTANCE_ID"

# Wait for instance to be running
echo "Waiting for instance to start..."
aws ec2 wait instance-running \
    --instance-ids $INSTANCE_ID \
    --region $AWS_REGION

# Get public IP address
PUBLIC_IP=$(aws ec2 describe-instances \
    --instance-ids $INSTANCE_ID \
    --region $AWS_REGION \
    --output text \
    --query 'Reservations[0].Instances[0].PublicIpAddress')

echo "Instance is running at: $PUBLIC_IP"

# Wait a bit for SSH to be ready
sleep 60

# Copy files to EC2 instance
echo "Copying files to EC2 instance..."
scp -i "$KEY_PAIR_NAME.pem" -r $PROJECT_DIR ec2-user@$PUBLIC_IP:/home/ec2-user/quiz-online

# Install Docker and Docker Compose on EC2 instance
echo "Installing Docker and Docker Compose on EC2 instance..."
ssh -i "$KEY_PAIR_NAME.pem" ec2-user@$PUBLIC_IP << 'EOF'
    sudo yum update -y
    sudo amazon-linux-extras install docker -y
    sudo service docker start
    sudo usermod -a -G docker ec2-user
    
    # Install Docker Compose
    sudo curl -L "https://github.com/docker/compose/releases/download/v2.20.0/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
    sudo chmod +x /usr/local/bin/docker-compose
    
    # Verify installation
    docker --version
    docker-compose --version
EOF

# Deploy the application using Docker Compose
echo "Deploying application using Docker Compose..."
ssh -i "$KEY_PAIR_NAME.pem" ec2-user@$PUBLIC_IP << EOF
    cd /home/ec2-user/quiz-online
    docker-compose up -d
EOF

echo "Deployment completed!"
echo "Frontend is accessible at: http://$PUBLIC_IP"
echo "Backend API is accessible at: http://$PUBLIC_IP:9192/api/quizzes/all-questions"

# Cleanup instructions
echo ""
echo "To clean up resources:"
echo "1. Terminate the EC2 instance: aws ec2 terminate-instances --instance-ids $INSTANCE_ID --region $AWS_REGION"
echo "2. Delete the security group: aws ec2 delete-security-group --group-id $SECURITY_GROUP_ID --region $AWS_REGION"