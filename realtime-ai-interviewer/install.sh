#!/bin/bash

echo "Installing RealTime AI Interviewer dependencies..."
echo

echo "Step 1: Installing Node.js dependencies..."
npm install next@14.0.4 react@18.2.0 react-dom@18.2.0 typescript@5.3.0
npm install @types/node@20.10.0 @types/react@18.2.0 @types/react-dom@18.2.0
npm install tailwindcss@3.3.6 autoprefixer@10.4.16 postcss@8.4.32
npm install eslint@8.55.0 eslint-config-next@14.0.4

echo
echo "Step 2: Installing AI and Voice dependencies..."
npm install openai@4.20.1 @google/generative-ai@0.1.3
npm install @vapi-ai/web@1.3.0 axios@1.6.2 uuid@9.0.1 @types/uuid@9.0.7

echo
echo "Step 3: Installing UI dependencies..."
npm install lucide-react@0.294.0 clsx@2.0.0 tailwind-merge@2.0.0

echo
echo "Installation complete!"
echo
echo "Next steps:"
echo "1. Copy .env.example to .env.local"
echo "2. Add your API keys to .env.local"
echo "3. Run: npm run dev"
echo
