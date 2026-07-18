FROM mcr.microsoft.com/playwright:v1.45.1-jammy

# Set the execution working directory
WORKDIR /app

# Copy dependency manifests
COPY package*.json ./

# Install project dependencies
RUN npm ci

# Copy project files (respecting .dockerignore or .gitignore matches)
COPY . .

# Default shell command executes the test script
CMD ["npm", "run", "test"]
