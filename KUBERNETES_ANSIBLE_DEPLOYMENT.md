# Quiz Online Application - Kubernetes and Ansible Deployment

This document describes how to deploy the Quiz Online application using Kubernetes and Ansible for better scalability and management.

## Prerequisites

Before deploying the application, ensure you have the following installed:

1. Docker
2. Kubernetes cluster (Minikube, k3s, or cloud provider)
3. kubectl CLI
4. Ansible
5. Ansible Kubernetes collection

## Directory Structure

```
quiz-online-1/
├── k8s/
│   ├── mysql-deployment.yaml
│   ├── backend-deployment.yaml
│   └── frontend-deployment.yaml
├── ansible/
│   ├── deploy-k8s.yaml
│   ├── build-images.yaml
│   ├── site.yaml
│   └── roles/
│       ├── setup/
│       │   └── tasks/
│       │       └── main.yaml
│       └── deploy/
│           └── tasks/
│               └── main.yaml
└── KUBERNETES_ANSIBLE_DEPLOYMENT.md
```

## Deployment Steps

### 1. Install Ansible Kubernetes Collection

```bash
ansible-galaxy collection install kubernetes.core
```

### 2. Verify Prerequisites

Ensure Docker and kubectl are properly configured:

```bash
docker version
kubectl version --client
```

### 3. Deploy Using Ansible

Run the main Ansible playbook:

```bash
cd ansible
ansible-playbook site.yaml
```

Or run specific tags:

```bash
# Setup only
ansible-playbook site.yaml --tags setup

# Deploy only
ansible-playbook site.yaml --tags deploy
```

## Kubernetes Deployment Details

### MySQL Database

- Deployment with persistent storage
- Service exposed on port 3306
- Environment variables for database configuration

### Backend (Spring Boot)

- Deployment with readiness and liveness probes
- Service exposed on port 9192
- Environment variables for database connection

### Frontend (React)

- Deployment with environment variables for API URL
- Service exposed on port 80 with LoadBalancer type
- Connects to backend via Kubernetes service discovery

## Accessing the Application

After deployment, access the application using:

```bash
# Get service information
kubectl get svc -n quiz-app

# For Minikube
minikube service quiz-frontend -n quiz-app

# For cloud providers, use the external IP
kubectl get svc quiz-frontend -n quiz-app
```

## Scaling the Application

To scale the application, modify the `replicas` field in the deployment files or use kubectl:

```bash
# Scale backend to 3 replicas
kubectl scale deployment quiz-backend --replicas=3 -n quiz-app

# Scale frontend to 2 replicas
kubectl scale deployment quiz-frontend --replicas=2 -n quiz-app
```

## Updating the Application

To update the application:

1. Build new Docker images with updated tags
2. Update the image tags in the deployment files
3. Apply the updated deployments:

```bash
kubectl apply -f k8s/backend-deployment.yaml -n quiz-app
kubectl apply -f k8s/frontend-deployment.yaml -n quiz-app
```

## Monitoring and Troubleshooting

Check pod status:
```bash
kubectl get pods -n quiz-app
```

View pod logs:
```bash
kubectl logs -n quiz-app <pod-name>
```

Describe services for debugging:
```bash
kubectl describe svc quiz-frontend -n quiz-app
kubectl describe svc quiz-backend -n quiz-app
```

## Benefits of Kubernetes and Ansible Deployment

1. **Scalability**: Easily scale application components based on demand
2. **High Availability**: Kubernetes ensures application availability with restart policies and health checks
3. **Automation**: Ansible provides repeatable, idempotent deployment processes
4. **Environment Consistency**: Same deployment process across development, staging, and production
5. **Resource Management**: Efficient resource allocation and utilization
6. **Rolling Updates**: Zero-downtime deployments with rollback capabilities