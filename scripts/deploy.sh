#!/bin/bash

# Deployment script for AWS ECS
set -e

# Configuration
PROJECT_NAME="simba-beer"
AWS_REGION="us-east-1"
ECR_REPOSITORY="${PROJECT_NAME}-app"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Functions
log_info() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

log_warn() {
    echo -e "${YELLOW}[WARN]${NC} $1"
}

log_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if AWS CLI is installed
if ! command -v aws &> /dev/null; then
    log_error "AWS CLI is not installed. Please install it first."
    exit 1
fi

# Check if Docker is running
if ! docker info &> /dev/null; then
    log_error "Docker is not running. Please start Docker first."
    exit 1
fi

# Get AWS account ID
AWS_ACCOUNT_ID=$(aws sts get-caller-identity --query Account --output text)
if [ -z "$AWS_ACCOUNT_ID" ]; then
    log_error "Failed to get AWS account ID. Please check your AWS credentials."
    exit 1
fi

ECR_URI="${AWS_ACCOUNT_ID}.dkr.ecr.${AWS_REGION}.amazonaws.com/${ECR_REPOSITORY}"

log_info "Starting deployment process..."
log_info "AWS Account ID: $AWS_ACCOUNT_ID"
log_info "ECR Repository: $ECR_URI"

# Login to ECR
log_info "Logging in to Amazon ECR..."
aws ecr get-login-password --region $AWS_REGION | docker login --username AWS --password-stdin $ECR_URI

# Build Docker image
log_info "Building Docker image..."
docker build -t $ECR_REPOSITORY:latest .

# Tag image for ECR
log_info "Tagging image for ECR..."
docker tag $ECR_REPOSITORY:latest $ECR_URI:latest

# Push image to ECR
log_info "Pushing image to ECR..."
docker push $ECR_URI:latest

# Update ECS service
log_info "Updating ECS service..."
aws ecs update-service \
    --cluster "${PROJECT_NAME}-cluster" \
    --service "${PROJECT_NAME}-app-service" \
    --force-new-deployment \
    --region $AWS_REGION

log_info "Waiting for deployment to complete..."
aws ecs wait services-stable \
    --cluster "${PROJECT_NAME}-cluster" \
    --services "${PROJECT_NAME}-app-service" \
    --region $AWS_REGION

log_info "Deployment completed successfully!"

# Get ALB DNS name
ALB_DNS=$(aws elbv2 describe-load-balancers \
    --names "${PROJECT_NAME}-alb" \
    --query 'LoadBalancers[0].DNSName' \
    --output text \
    --region $AWS_REGION 2>/dev/null || echo "")

if [ ! -z "$ALB_DNS" ]; then
    log_info "Application is available at: http://$ALB_DNS"
fi