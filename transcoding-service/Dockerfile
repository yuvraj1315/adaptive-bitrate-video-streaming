FROM node:18-bullseye

WORKDIR /app

# Install ffmpeg for transcoding
RUN apt-get update && apt-get install -y ffmpeg && apt-get clean

COPY package*.json ./
RUN npm install --production

COPY . .

# Workers run continuously
CMD ["node", "transcode.js"]
