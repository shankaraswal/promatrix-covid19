# Use Node.js 17 which supports --openssl-legacy-provider
FROM node:17-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy source code
COPY . .

# Make start script executable
RUN chmod +x start.sh

# Expose port 3000
EXPOSE 3000

# Start the development server using our custom script
CMD ["./start.sh"]