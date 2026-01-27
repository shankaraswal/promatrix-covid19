#!/bin/bash

# Set Node.js options for legacy OpenSSL support
export NODE_OPTIONS="--openssl-legacy-provider"

# Print Node.js version for debugging
echo "Node.js version: $(node --version)"
echo "npm version: $(npm --version)"
echo "NODE_OPTIONS: $NODE_OPTIONS"

# Install dependencies
npm ci

# Build the project
npm run build