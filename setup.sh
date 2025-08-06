#!/bin/bash

echo "🚀 Setting up Bloom Mentorship Platform..."

# Fix npm cache permissions if needed
echo "📦 Fixing npm cache permissions..."
sudo chown -R $(whoami) ~/.npm

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Create .env.local if it doesn't exist
if [ ! -f .env.local ]; then
    echo "📝 Creating .env.local file..."
    echo "# Environment variables for Bloom Mentorship Platform" > .env.local
    echo "NEXT_PUBLIC_APP_NAME=Bloom Mentorship Platform" >> .env.local
fi

echo "✅ Setup complete! Run 'npm run dev' to start the development server." 