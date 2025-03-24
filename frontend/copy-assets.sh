#!/bin/bash

# Create necessary directories in dist if they don't exist
mkdir -p dist/icons
mkdir -p dist/static/images

# Copy icons
cp -r public/icons/* dist/icons/

# Copy static images
cp -r public/static/images/* dist/static/images/

# Copy manifest and service worker
cp src/manifest.json dist/
cp src/service-worker.js dist/

echo "Assets copied successfully to dist folder"
