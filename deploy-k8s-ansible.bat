@echo off
title Quiz Online Application - Kubernetes and Ansible Deployment

echo Quiz Online Application - Kubernetes and Ansible Deployment
echo ==========================================================

REM Check if required tools are installed
echo Checking prerequisites...

REM Check Docker
docker version >nul 2>&1
if %errorlevel% neq 0 (
    echo Docker is not installed. Please install Docker and try again.
    pause
    exit /b 1
) else (
    echo ✓ Docker is installed
)

REM Check kubectl
kubectl version --client >nul 2>&1
if %errorlevel% neq 0 (
    echo kubectl is not installed. Please install kubectl and try again.
    pause
    exit /b 1
) else (
    echo ✓ kubectl is installed
)

REM Check Ansible
ansible --version >nul 2>&1
if %errorlevel% neq 0 (
    echo Ansible is not installed. Please install Ansible and try again.
    pause
    exit /b 1
) else (
    echo ✓ Ansible is installed
)

REM Check Ansible Kubernetes collection
ansible-galaxy collection list kubernetes.core >nul 2>&1
if %errorlevel% neq 0 (
    echo Installing Kubernetes Ansible collection...
    ansible-galaxy collection install kubernetes.core
) else (
    echo ✓ Kubernetes Ansible collection is installed
)

echo.
echo Prerequisites check completed successfully!
echo.

REM Check if Kubernetes cluster is accessible
echo Checking Kubernetes cluster connectivity...
kubectl cluster-info >nul 2>&1
if %errorlevel% neq 0 (
    echo ✗ Cannot connect to Kubernetes cluster
    echo Please ensure your Kubernetes cluster is running and kubectl is configured correctly.
    pause
    exit /b 1
) else (
    echo ✓ Kubernetes cluster is accessible
)

echo.
echo Deployment Options:
echo 1. Full deployment (build images and deploy to Kubernetes)
echo 2. Build Docker images only
echo 3. Deploy to Kubernetes only (requires pre-built images)
echo.

choice /c 123 /m "Select deployment option"
if %errorlevel% equ 1 (
    echo Starting full deployment...
    cd ansible
    ansible-playbook site.yaml
) else if %errorlevel% equ 2 (
    echo Building Docker images...
    cd ansible
    ansible-playbook build-images.yaml
) else if %errorlevel% equ 3 (
    echo Deploying to Kubernetes...
    cd ansible
    ansible-playbook deploy-k8s.yaml
) else (
    echo Invalid option. Please run the script again and select a valid option.
    pause
    exit /b 1
)

echo.
echo Deployment process completed!
echo Check the output above for any errors or additional instructions.
echo.
echo To access your application:
echo 1. Get service information: kubectl get svc -n quiz-app
echo 2. For Minikube: minikube service quiz-frontend -n quiz-app
echo 3. For cloud providers: Check the EXTERNAL-IP of the quiz-frontend service
echo.
pause