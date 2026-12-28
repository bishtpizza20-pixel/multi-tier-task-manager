# Multi-Tier Task Manager

A containerized Task Manager application built using Docker, Node.js, Express, MySQL, and Nginx.

## Project Overview

This project demonstrates a three-tier application architecture consisting of:

- **Frontend:** HTML, CSS, and JavaScript served using Nginx.
- **Backend:** Node.js and Express REST API.
- **Database:** MySQL for storing tasks.

Docker Compose is used to build and manage all three services.

## Architecture

```text
             User / Browser
                   |
                   v
             Nginx Frontend
              Port 8080
                   |
              API Requests
                   |
                   v
             Node.js Backend
               Port 3000
                   |
                   v
                MySQL
               Port 3306
```

## Technologies Used

- Docker
- Docker Compose
- Nginx
- Node.js
- Express.js
- MySQL
- HTML, CSS, JavaScript
- Git and GitHub

## Features

- Add new tasks.
- Fetch and display saved tasks.
- REST API integration.
- Containerized frontend, backend, and database.
- Docker networking for service communication.
- Persistent database storage using Docker volumes.
- Database health check and service dependency management.

## Project Structure

```text
multi-tier-app/
├── frontend/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   ├── Dockerfile
│   └── nginx.conf
├── backend/
│   ├── server.js
│   ├── db.js
│   ├── package.json
│   ├── package-lock.json
│   └── Dockerfile
├── database/
│   └── init.sql
├── docker-compose.yml
└── .gitignore
```

## How to Run the Project

### Prerequisites

- Docker Engine
- Docker Compose

### 1. Clone the repository

```bash
git clone https://github.com/bishtpizza20-pixel/multi-tier-task-manager.git
cd multi-tier-task-manager
```

### 2. Configure environment variables

Create a `.env` file in the project root and configure the required MySQL and backend database credentials.

### 3. Build and start containers

```bash
docker-compose up -d --build
```

### 4. Access the application

Open your browser:

```text
http://localhost:8080
```

### 5. Stop the containers

```bash
docker-compose down
```

## Learning Outcomes

- Understanding multi-tier application architecture.
- Building and managing Docker containers.
- Container-to-container communication using Docker networks.
- Managing persistent data with Docker volumes.
- Configuring Nginx as a reverse proxy.
- Connecting a Node.js backend with MySQL.
- Using Git and GitHub for version control.

## Future Improvements

- Implement automated CI using GitHub Actions.
- Push Docker images to GitHub Container Registry (GHCR).
- Explore deployment options.
