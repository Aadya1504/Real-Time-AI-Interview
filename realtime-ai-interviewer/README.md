# RealTime AI Interviewer

A fully functional real-time AI interviewer application built with Next.js, TypeScript, Vapi, and OpenAI/Gemini. This application simulates human-like voice interviews with live transcription and intelligent AI responses.

## 🚀 Features

- **Real-time Voice Interviews**: Natural conversation flow with AI interviewer
- **Live Transcription**: Speech-to-text conversion displayed in real-time
- **Intelligent AI Responses**: Powered by OpenAI GPT-4 or Google Gemini
- **Voice Streaming**: High-quality text-to-speech using Vapi
- **Interview Evaluation**: Automated performance analysis and scoring
- **Modern UI**: Clean, responsive interface built with TailwindCSS
- **Vercel Ready**: Optimized for seamless deployment

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 + TypeScript + TailwindCSS
- **Backend**: Next.js API Routes
- **Voice AI**: Vapi for real-time voice streaming
- **AI Models**: OpenAI GPT-4 / Google Gemini
- **Styling**: TailwindCSS + Lucide React Icons
- **Deployment**: Vercel

## 📋 Prerequisites

Before running this application, you'll need:

1. **Node.js** (version 18 or higher)
2. **npm** or **yarn** package manager
3. **API Keys** for the following services:
   - Vapi (Public & Private keys)
   - OpenAI API key OR Google Gemini API key

## 🔧 Setup Instructions

### 1. Clone and Install Dependencies

```bash
# Navigate to the project directory
cd realtime-ai-interviewer

# Install all dependencies
npm install
```

### 2. Environment Configuration

Create a `.env.local` file in the root directory:

```bash
cp .env.example .env.local
```

Edit `.env.local` and add your API keys:

```env
# Vapi API Configuration
VAPI_PUBLIC_KEY=your_vapi_public_key_here
VAPI_PRIVATE_KEY=your_vapi_private_key_here

# OpenAI API Configuration
OPENAI_API_KEY=your_openai_api_key_here

# Google Gemini API Configuration (Alternative to OpenAI)
GEMINI_API_KEY=your_gemini_api_key_here

# Application Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 3. Getting API Keys

#### Vapi API Keys
1. Visit [Vapi.ai](https://vapi.ai)
2. Sign up for an account
3. Navigate to your dashboard
4. Copy your Public Key and Private Key

#### OpenAI API Key
1. Visit [OpenAI Platform](https://platform.openai.com)
2. Sign up/Login to your account
3. Go to API Keys section
4. Create a new API key

#### Google Gemini API Key (Alternative)
1. Visit [Google AI Studio](https://makersuite.google.com)
2. Sign up/Login with Google account
3. Generate an API key

### 4. Run the Application

```bash
# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎯 How to Use

1. **Setup Interview**:
   - Enter candidate name (required)
   - Specify position (optional, defaults to "Software Developer")
   - Click "Start Interview Setup"

2. **Start Interview**:
   - Click "Start Interview" button
   - Allow microphone permissions when prompted
   - Wait for the AI interviewer to begin

3. **During Interview**:
   - Speak clearly into your microphone
   - Wait for AI responses before speaking
   - Watch live transcription in real-time
   - Interview typically lasts 10-15 minutes

4. **End Interview**:
   - Click "End Interview" button
   - View automated evaluation and scoring
   - Review transcript and feedback

## 🚀 Deployment to Vercel

### 1. Prepare for Deployment

```bash
# Build the application
npm run build

# Test the build locally
npm start
```

### 2. Deploy to Vercel

#### Option A: Vercel CLI
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow the prompts and add environment variables
```

#### Option B: GitHub Integration
1. Push your code to GitHub
2. Connect your GitHub repo to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically

### 3. Environment Variables in Vercel

In your Vercel dashboard, add these environment variables:
- `VAPI_PUBLIC_KEY`
- `VAPI_PRIVATE_KEY`
- `OPENAI_API_KEY` (or `GEMINI_API_KEY`)
- `NEXT_PUBLIC_APP_URL` (your Vercel domain)

## 📁 Project Structure

```
realtime-ai-interviewer/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── evaluate/
│   │   │       └── route.ts          # Interview evaluation API
│   │   ├── globals.css               # Global styles
│   │   ├── layout.tsx                # Root layout
│   │   └── page.tsx                  # Home page
│   ├── components/
│   │   └── InterviewDashboard.tsx    # Main interview interface
│   ├── hooks/
│   │   └── useInterview.ts           # Interview state management
│   ├── lib/
│   │   ├── ai.ts                     # OpenAI/Gemini integration
│   │   └── vapi.ts                   # Vapi voice streaming
│   └── types/
│       └── interview.ts              # TypeScript interfaces
├── .env.example                      # Environment template
├── .gitignore
├── next.config.js
├── package.json
├── README.md
├── tailwind.config.ts
└── tsconfig.json
```

## 🔧 Troubleshooting

### Common Issues

1. **Microphone not working**:
   - Ensure browser permissions are granted
   - Check if microphone is being used by other applications
   - Try refreshing the page

2. **API Key errors**:
   - Verify all API keys are correctly set in `.env.local`
   - Check API key permissions and quotas
   - Ensure keys are not expired

3. **Voice streaming issues**:
   - Check Vapi API key validity
   - Ensure stable internet connection
   - Try different browser (Chrome recommended)

4. **Build errors**:
   - Run `npm install` to ensure all dependencies are installed
   - Check Node.js version (18+ required)
   - Clear `.next` folder and rebuild

### Performance Optimization

- Use Chrome browser for best WebRTC support
- Ensure stable internet connection (minimum 1 Mbps)
- Close unnecessary browser tabs during interviews
- Use headphones to prevent audio feedback

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you encounter any issues:

1. Check the troubleshooting section above
2. Review the [Vapi documentation](https://docs.vapi.ai)
3. Check [OpenAI API documentation](https://platform.openai.com/docs)
4. Open an issue in this repository

## 🎉 Acknowledgments

- [Vapi.ai](https://vapi.ai) for real-time voice streaming
- [OpenAI](https://openai.com) for GPT-4 language model
- [Google](https://ai.google.dev) for Gemini AI model
- [Vercel](https://vercel.com) for deployment platform
- [Next.js](https://nextjs.org) for the React framework

---

**Built with ❤️ for seamless AI interviews**
