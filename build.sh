#!/bin/bash
set -e

# Set Node.js options for legacy OpenSSL support
export NODE_OPTIONS="--openssl-legacy-provider"

# Print environment info for debugging
echo "=== Vercel Build Environment ==="
echo "Node.js version: $(node --version)"
echo "npm version: $(npm --version)"
echo "NODE_OPTIONS: $NODE_OPTIONS"
echo "================================"

# Test Node.js compatibility
echo "Testing Node.js compatibility..."
node deploy-test.js

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
  echo "Installing dependencies..."
  npm ci
fi

# Build the project
echo "Building the project..."
npm run build:legacy

echo "✅ Build completed successfully!"