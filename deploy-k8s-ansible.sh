#!/bin/bash

# Quiz Online Application - Kubernetes and Ansible Deployment Script

echo "Quiz Online Application - Kubernetes and Ansible Deployment"
echo "=========================================================="

# Check if required tools are installed
echo "Checking prerequisites..."

# Check Docker
if ! command -v docker &> /dev/null
then
    echo "Docker is not installed. Please install Docker and try again."
    exit 1
else
    echo "✓ Docker is installed"
fi

# Check kubectl
if ! command -v kubectl &> /dev/null
then
    echo "kubectl is not installed. Please install kubectl and try again."
    exit 1
else
    echo "✓ kubectl is installed"
fi

# Check Ansible
if ! command -v ansible &> /dev/null
then
    echo "Ansible is not installed. Please install Ansible and try again."
    exit 1
else
    echo "✓ Ansible is installed"
fi

# Check Ansible Kubernetes collection
if ! ansible-galaxy collection list kubernetes.core &> /dev/null
then
    echo "Installing Kubernetes Ansible collection..."
    ansible-galaxy collection install kubernetes.core
else
    echo "✓ Kubernetes Ansible collection is installed"
fi

echo ""
echo "Prerequisites check completed successfully!"
echo ""

# Check if Kubernetes cluster is accessible
echo "Checking Kubernetes cluster connectivity..."
if kubectl cluster-info &> /dev/null
then
    echo "✓ Kubernetes cluster is accessible"
else
    echo "✗ Cannot connect to Kubernetes cluster"
    echo "Please ensure your Kubernetes cluster is running and kubectl is configured correctly."
    exit 1
fi

echo ""
echo "Deployment Options:"
echo "1. Full deployment (build images and deploy to Kubernetes)"
echo "2. Build Docker images only"
echo "3. Deploy to Kubernetes only (requires pre-built images)"
echo ""

read -p "Select deployment option (1-3): " choice

case $choice in
    1)
        echo "Starting full deployment..."
        cd ansible
        ansible-playbook site.yaml
        ;;
    2)
        echo "Building Docker images..."
        cd ansible
        ansible-playbook build-images.yaml
        ;;
    3)
        echo "Deploying to Kubernetes..."
        cd ansible
        ansible-playbook deploy-k8s.yaml
        ;;
    *)
        echo "Invalid option. Please run the script again and select a valid option."
        exit 1
        ;;
esac

echo ""
echo "Deployment process completed!"
echo "Check the output above for any errors or additional instructions."
echo ""
echo "To access your application:"
echo "1. Get service information: kubectl get svc -n quiz-app"
echo "2. For Minikube: minikube service quiz-frontend -n quiz-app"
echo "3. For cloud providers: Check the EXTERNAL-IP of the quiz-frontend service"