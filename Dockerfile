FROM node:20-alpine

WORKDIR /app

# Copy package files and install production dependencies
COPY package*.json ./
RUN npm install --production

# Copy the rest of the project files
COPY . .

# Build the app (adjust if your build script is different, e.g., npm run build:client && npm run build:server)
RUN npm run build

# Expose the port your app runs on (change if not 3000)
EXPOSE 3000

# Use NODE_ENV=production to ensure production mode
CMD ["npm", "run", "serve"]