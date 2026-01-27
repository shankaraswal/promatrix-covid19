#!/bin/sh
export NODE_OPTIONS="--openssl-legacy-provider"
echo "Starting React development server with Node.js $(node --version)"
echo "NODE_OPTIONS: $NODE_OPTIONS"
exec npm start