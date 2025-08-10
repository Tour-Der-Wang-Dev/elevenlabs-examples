# ElevenLabs Examples - Setup Guide

🎉 **Status: FIXED & RUNNING!** 🎉

The repository is now properly configured and running the **Conversational AI demo** on `http://localhost:3000`.

## 🚀 Quick Start

The repository is currently running the Conversational AI example. To access it:

1. **Visit the running demo**: The development server is active at `http://localhost:3000`
2. **View the examples index**: Open `index.html` in your browser for a complete overview

## 🔧 What Was Fixed

1. **Added missing scripts** to root `package.json`
2. **Fixed React version conflicts** in the conversational AI example
3. **Set up proper dev server commands** for multiple examples
4. **Created navigation system** to switch between examples

## 📋 Available Examples

| Example                  | Command                      | Description                                       |
| ------------------------ | ---------------------------- | ------------------------------------------------- |
| **Conversational AI** ⭐ | `npm run dev:convai`         | Real-time voice conversations (Currently Running) |
| Audio Native Player      | `npm run dev:audio-native`   | React text-to-speech integration                  |
| Screenshot to SFX        | `npm run dev:screenshot-sfx` | Generate sound effects from images                |
| Video to SFX             | `npm run dev:video-sfx`      | Create audio from video content                   |
| X to Voice               | `npm run dev:x-to-voice`     | Convert text to natural voice                     |
| Talk to Santa            | `npm run dev:santa`          | Holiday-themed conversational AI                  |

## 🔑 Environment Setup

Most examples require ElevenLabs API credentials:

1. **Copy environment file**:

   ```bash
   cd examples/conversational-ai/nextjs
   cp .env.example .env
   ```

2. **Add your credentials**:

   ```bash
   ELEVENLABS_API_KEY="your_api_key_here"
   AGENT_ID="your_agent_id_here"  # For conversational AI
   ```

3. **Get credentials**: Visit [ElevenLabs Console](https://elevenlabs.io/docs/conversational-ai/docs/agent-setup)

## 🔄 Switching Examples

To run a different example:

1. **Stop current server**: `Ctrl+C` in terminal
2. **Install dependencies**: `npm run install:example-name`
3. **Start new example**: `npm run dev:example-name`

Example:

```bash
npm run install:audio-native
npm run dev:audio-native
```

## 🛠️ Development Commands

```bash
# Install dependencies for specific examples
npm run install:convai
npm run install:audio-native
npm run install:screenshot-sfx
npm run install:video-sfx
npm run install:x-to-voice
npm run install:santa

# Run specific examples
npm run dev:convai          # Currently running
npm run dev:audio-native
npm run dev:screenshot-sfx
npm run dev:video-sfx
npm run dev:x-to-voice
npm run dev:santa
```

## 📚 Documentation

- [ElevenLabs API Docs](https://elevenlabs.io/docs/api-reference/getting-started)
- [Conversational AI Guide](https://elevenlabs.io/docs/conversational-ai/quickstart)
- [React SDK Documentation](https://elevenlabs.io/docs/libraries/conversational-ai-sdk-js)

## 🐛 Troubleshooting

If you encounter issues:

1. **Clear dependencies**: `rm -rf node_modules package-lock.json`
2. **Reinstall**: `npm install`
3. **Check environment variables**: Ensure `.env` files are properly configured
4. **Verify API keys**: Test your ElevenLabs credentials

## 🎯 Current Status

✅ **Repository structure**: Fixed and functional  
✅ **Dependencies**: Installed and resolved  
✅ **Dev server**: Running on port 3000  
✅ **Example selection**: Ready to switch between demos  
⚙️ **Environment**: Needs API key configuration for full functionality
