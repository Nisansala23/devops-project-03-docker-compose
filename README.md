# DevOps Project 03 - Multi-Container Pizza Shop with Docker Compose

A full-stack containerized Pizza Shop application deployed to AWS EC2 using Docker Compose, with an automated CI/CD pipeline that builds and pushes multiple Docker images to AWS ECR.

## Project Overview

This project demonstrates end-to-end deployment of a **multi-container application** to AWS EC2 using **Docker Compose**. The application consists of a React frontend, Spring Boot backend, and PostgreSQL database - all orchestrated together. Every code push to the main branch triggers a CI/CD pipeline that builds both frontend and backend Docker images, pushes them to AWS ECR, and deploys the entire stack to EC2.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 19 + Vite + Framer Motion |
| **Backend** | Spring Boot 4 + Java 17 |
| **Database** | PostgreSQL 15 |
| **Web Server** | Nginx (with API proxy) |
| **Containerization** | Docker + Docker Compose |
| **Cloud** | AWS EC2 + ECR + IAM |
| **CI/CD** | GitHub Actions |

## Architecture

```
Developer Push → GitHub Actions → Build Frontend & Backend Images → Push to ECR → SSH to EC2 → docker compose up
                                                                                            ↓
                                                    ┌─────────────┬─────────────┬─────────────┐
                                                    ↓             ↓             ↓
                                            [React Frontend] [Spring Backend] [PostgreSQL]
```

## Project Structure

```
devops-project-03-docker-compose/
├── backend/                          # Spring Boot Backend
│   ├── src/main/java/com/pizzashop/
│   ├── Dockerfile                    # Multi-stage Java build
│   └── pom.xml
│
├── frontend/                         # React Frontend
│   ├── src/components/
│   ├── Dockerfile                    # Multi-stage React build
│   ├── nginx.conf                    # API proxy config
│   └── package.json
│
├── .github/workflows/
│   └── ci-cd.yml                     # GitHub Actions Pipeline
│
├── docker-compose.yml                # Multi-container orchestration
├── .env.example                      # Environment template
└── README.md
```

## Run Locally

### Prerequisites
- Docker & Docker Compose
- Node.js 20+ (for frontend dev)
- Java 17 (for backend dev)

### Quick Start

```bash
# Clone repository
git clone https://github.com/Nisansala23/devops-project-03-docker-compose.git
cd devops-project-03-docker-compose

# Create .env file
cp .env.example .env

# Start all services
docker compose up --build

# Access application
# Frontend: http://localhost
# Backend API: http://localhost:8080/api/pizzas
```

### Stop Services

```bash
# Stop all containers
docker compose down

# Stop and remove volumes (deletes database data)
docker compose down -v
```

## CI/CD Pipeline Details

### Triggers
- ✅ Push to main branch
- ✅ Pull request to main branch

### Pipeline Jobs

| Job | Description | Duration |
|-----|-------------|----------|
| **Build and Push to ECR** | Builds both frontend & backend images, pushes to ECR | ~1m 20s |
| **Deploy to EC2** | SSH to EC2, pulls new images, restarts containers | ~30s |
| **Pipeline Summary** | Prints deployment summary and website URL | ~2s |

### GitHub Secrets Required

```
AWS_ACCESS_KEY_ID
AWS_SECRET_ACCESS_KEY
AWS_REGION              (us-east-1)
AWS_ACCOUNT_ID
EC2_HOST                (Public IP)
EC2_USERNAME            (ec2-user)
EC2_SSH_KEY             (SSH private key content)
```

## Docker Multi-Stage Builds

### Frontend Dockerfile
```
Stage 1: Build with Node.js (npm ci → npm run build → /dist)
Stage 2: Serve with Nginx (copy files + nginx.conf + port 80)
Result: Optimized image ~50MB
```

### Backend Dockerfile
```
Stage 1: Build with Maven (download dependencies → compile → package JAR)
Stage 2: Runtime with JRE (copy only JAR → port 8080)
Result: Small image ~180MB
```

## AWS Infrastructure

| Resource | Purpose |
|----------|---------|
| **ECR Repositories** | Store frontend & backend Docker images |
| **EC2 Instance (t2.micro)** | Run the multi-container application |
| **IAM Role** | Grant EC2 permission to pull from ECR |
| **Security Group** | Firewall rules (SSH, HTTP, 8080) |

## Screenshots

### Application UI

**Homepage with Traveling Pizza Animation**
![Homepage](./screenshots/08-app-homepage.png)

**Products Section with Database Integration**
![Products](./screenshots/07-app-products-section.png)

**Admin Panel - Manage Menu**
![Admin Panel](./screenshots/06-app-admin-panel.png)

### CI/CD Pipeline

**GitHub Actions Pipeline Success**
![Pipeline](./screenshots/05-github-actions-pipeline.png)

### AWS Infrastructure

**ECR Frontend Repository**
![ECR Frontend](./screenshots/03-ecr-frontend-images.png)

**ECR Backend Repository**
![ECR Backend](./screenshots/04-ecr-backend-images.png)

**EC2 Instance Details**
![EC2 Details](./screenshots/02-ec2-instance-details.png)

**Containers Running on EC2**
![Containers Running](./screenshots/01-ec2-containers-running.png)

## What I Learned

### Technical Skills
✅ Multi-container orchestration with Docker Compose  
✅ Docker networking (services communicate via service names)  
✅ Managing multiple Docker images with AWS ECR  
✅ Nginx as reverse proxy (routing /api/ to backend)  
✅ PostgreSQL data persistence with Docker volumes  
✅ Environment variable management across services  
✅ Health checks and service dependencies  
✅ Building CI/CD pipelines for multi-container apps  

### DevOps Principles
✅ Separation of concerns (each service in own container)  
✅ Infrastructure as configuration (docker-compose.yml)  
✅ Automated multi-image deployments  
✅ Zero-downtime updates with force-recreate  
✅ Security best practices (secrets, IAM)  

## Challenges & Solutions

### Challenge 1: Frontend UI Differences (Local vs Docker)
**Problem:** Different layouts between Vite dev server and Nginx production  
**Solution:** Removed conflicting Tailwind CDN, kept only custom CSS

### Challenge 2: Traveling Pizza Animation Positions
**Problem:** Animation positions different between dev and production  
**Solution:** Dynamic position calculation based on actual DOM sections

### Challenge 3: docker compose Command Not Found
**Problem:** Amazon Linux 2023 didn't have Docker Compose plugin  
**Solution:** Installed Docker Compose plugin manually

### Challenge 4: Service Dependencies
**Problem:** Backend crashed when database wasn't ready  
**Solution:** Used `depends_on` with health checks in docker-compose.yml

## Live Demo

🎬 **Frontend Demo Video** (0.28s loop)

https://user-images.githubusercontent.com/173238597/videos/demo.mp4

*Shows: Homepage animation → Products loading from database → Admin panel*

---

## Author

**Nisansala Sandeepani**  
DevOps Engineer | AWS | Docker | Kubernetes

**GitHub:** [@Nisansala23](https://github.com/Nisansala23)  
**Email:** tmnisansala001@gmail.com

---

**Status:** ✅ Project completed successfully with all features working in production
