# Node.js Demo App — CI/CD Pipeline

This is a simple Node.js and Express app (`index.js`) with a basic test file (`test.js`) and a `Dockerfile`. I built this project to set up an automated CI/CD pipeline using GitHub Actions and Docker Hub.

## How the Pipeline Works
Every time I push new code to the `main` branch, GitHub Actions automatically triggers the workflow in `.github/workflows/main.yml`:
1. **Test (`test`):** Downloads the code, sets up Node.js, installs the dependencies with `npm ci`, and runs `npm test` to make sure nothing is broken.
2. **Build & Push (`build-and-push`):** Runs only after the tests pass. It logs into my Docker Hub account, builds the Docker image from the `Dockerfile`, and pushes it with both the `:latest` tag and the current commit SHA tag.

## Setup & Configuration
To make this workflow run on GitHub, I configured the following in the repository settings:
* **Secret (`DOCKERHUB_TOKEN`):** My Docker Hub Personal Access Token for authentication.
* **Variable (`DOCKERHUB_USERNAME`):** `aditya10145`
* **Docker Hub Image:** `aditya10145/nodejs-demo-app`
