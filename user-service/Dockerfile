FROM node:18-alpine AS base
WORKDIR /app

COPY package*.json ./
RUN npm install --production

COPY . .

EXPOSE 7001
CMD ["node", "server.js"]
