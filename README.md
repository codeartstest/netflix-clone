# Netflix Clone

A full-stack Netflix clone web application with a Node.js/Express backend and React frontend.

## Project Structure

```
netflix-clone/
├── backend/          # Node.js/Express API server
├── frontend/         # React frontend application
├── docker-compose.yml
├── sonar-project.properties
└── .env.example
```

## Quick Start

### Using Docker Compose

1. Copy the environment template:
   ```bash
   cp .env.example .env
   ```

2. Build and start all services:
   ```bash
   docker-compose up --build
   ```

3. Access the application:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

### Manual Setup

#### Backend

```bash
cd backend
npm install
npm run dev
```

#### Frontend

```bash
cd frontend
npm install
npm start
```

## Environment Variables

See `.env.example` for required environment variables.

## CI/CD

The project uses GitHub Actions for CI/CD:
- **sonar-scan**: Code quality and test coverage analysis via SonarCloud
- **sonar-qg-check**: Quality gate verification
- **build**: Build, test, and push Docker images to JFrog Artifactory
- **deploy-to-jfrog**: Deploy stable-tagged images to JFrog
- **verify-jfrog**: Verify artifacts exist in JFrog Artifactory

## Tech Stack

- **Backend**: Node.js 22, Express, JWT authentication
- **Frontend**: React 18, React Router, Axios
- **Infrastructure**: Docker, GitHub Actions, JFrog Artifactory, SonarCloud
