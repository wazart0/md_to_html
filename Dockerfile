FROM node:18-bullseye

# Install build dependencies
RUN apt-get update && apt-get install -y \
    wget \
    file \
    libfuse2 \
    desktop-file-utils \
    && rm -rf /var/lib/apt/lists/*

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies including pkg
RUN npm install && npm install -g pkg

# Copy application files
COPY . .

# Create dist directory
RUN mkdir -p /app/dist

# Make build script executable
RUN chmod +x docker-build.sh

# Run the build script
CMD ["./docker-build.sh"]
