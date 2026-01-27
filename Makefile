# Makefile for Pandemic Relief Connect Project

# Variables
DOCKER_IMAGE_NAME = pandemic-relief-connect
CONTAINER_NAME = pandemic-relief-container
PORT = 3000

# Default target
.PHONY: help
help:
	@echo "Available commands:"
	@echo "  make start     - Start the application using docker-compose"
	@echo "  make build     - Build the Docker image"
	@echo "  make run       - Run the container directly"
	@echo "  make stop      - Stop the running containers"
	@echo "  make restart   - Restart the application"
	@echo "  make logs      - Show application logs"
	@echo "  make shell     - Open shell in running container"
	@echo "  make clean     - Remove containers and images"
	@echo "  make install   - Install dependencies in container"
	@echo "  make test      - Run tests in container"
	@echo "  make prod      - Build production version"

# Start the application with docker-compose
.PHONY: start
start:
	@echo "Starting Pandemic Relief Connect application..."
	docker-compose up --build

# Start in detached mode
.PHONY: start-detached
start-detached:
	@echo "Starting Pandemic Relief Connect application in background..."
	docker-compose up --build -d

# Build the Docker image
.PHONY: build
build:
	@echo "Building Docker image..."
	docker build -t $(DOCKER_IMAGE_NAME) .

# Run container directly (without docker-compose)
.PHONY: run
run: build
	@echo "Running container..."
	docker run -p $(PORT):$(PORT) -v $(PWD):/app -v /app/node_modules --name $(CONTAINER_NAME) $(DOCKER_IMAGE_NAME)

# Stop containers
.PHONY: stop
stop:
	@echo "Stopping containers..."
	docker-compose down

# Restart the application
.PHONY: restart
restart: stop start

# Show logs
.PHONY: logs
logs:
	docker-compose logs -f

# Open shell in running container
.PHONY: shell
shell:
	docker-compose exec react-app sh

# Clean up containers and images
.PHONY: clean
clean:
	@echo "Cleaning up containers and images..."
	docker-compose down --rmi all --volumes --remove-orphans
	docker system prune -f

# Install dependencies
.PHONY: install
install:
	@echo "Installing dependencies..."
	docker-compose run --rm react-app npm install

# Run tests
.PHONY: test
test:
	@echo "Running tests..."
	docker-compose run --rm react-app npm test

# Build production version
.PHONY: prod
prod:
	@echo "Building production version..."
	docker-compose run --rm react-app npm run build

# Build production version locally
.PHONY: prod-local
prod-local:
	@echo "Building production version locally..."
	npm run build:legacy

# Start development server locally (without Docker)
.PHONY: start-local
start-local:
	@echo "Starting development server locally..."
	npm run start:legacy

# Check if containers are running
.PHONY: status
status:
	@echo "Container status:"
	docker-compose ps