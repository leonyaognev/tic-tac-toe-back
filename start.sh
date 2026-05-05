#!/bin/bash
echo "Building and starting NestJS backend..."
npm run build && node dist/main.js
