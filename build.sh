#!/usr/bin/bash

set -e

echo "🐋 Building executables using Docker..."
echo ""

# Create dist directory if it doesn't exist
mkdir -p dist

# Build Docker image
echo "📦 Building Docker image..."
docker build -t md-to-html-builder .

echo ""
echo "🔨 Running build in container..."
echo ""

# Run container with dist volume mounted
docker run --rm \
    -v "$(pwd)/dist:/app/dist" \
    md-to-html-builder

echo ""
echo "✨ Build artifacts are in the dist/ directory"
echo ""
echo "Usage examples:"
echo "  Linux binary:    ./dist/md-to-html-linux-x64 input.md output.html"
echo "  Linux AppImage:  ./dist/md-to-html-x86_64.AppImage input.md output.html"
echo "  Windows:         dist/md-to-html-win-x64.exe input.md output.html"
