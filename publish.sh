#!/bin/bash

echo "🚀 Publishing to GitHub..."

# Replace YOUR_USERNAME with your actual GitHub username
read -p "Enter your GitHub username: " username

git remote add origin https://github.com/$username/my-voice-agents-challenge.git
git push -u origin main

echo "✅ Repository published!"
echo "🔗 Your repo: https://github.com/$username/my-voice-agents-challenge"
