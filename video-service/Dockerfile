# ===== Base image =====
FROM node:18-alpine AS base
WORKDIR /app

# Copy only package files first for caching
COPY package*.json ./

# Install dependencies
RUN npm install --production

# Copy the app code
COPY . .

# Expose port for service
EXPOSE 7002

# Start the server
CMD ["node", "index.js"]
