#!/bin/bash

# 1. Install dependencies
echo "Installing dependencies"
npm install

# 2. Start the server in the background
echo "Starting Server"
nohup node src/app.js > app.log 2>&1 &

# 3. Wait for a few seconds to ensure the server starts
sleep 3
echo "Deployment Complete. Server running on port 8080."