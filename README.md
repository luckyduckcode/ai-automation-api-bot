# AutoVibe - AI Automation IDE

<div align="center">

![AutoVibe Logo](https://img.shields.io/badge/AutoVibe-AI%20Automation%20IDE-blue?style=for-the-badge)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)
[![Electron](https://img.shields.io/badge/Electron-39.2.2-47848F?style=for-the-badge&logo=electron)](https://www.electronjs.org/)
[![Ollama](https://img.shields.io/badge/Ollama-Powered-000000?style=for-the-badge)](https://ollama.ai)

**A powerful, AI-driven automation IDE that lets you create Python scripts using natural language.**

[Features](#-features) • [Quick Start](#-quick-start) • [Documentation](#-documentation) • [API](#-api-server) • [Contributing](#-contributing)

</div>

---

## 🌟 Overview

AutoVibe is a local-first, AI-powered IDE designed for "vibe coding" - creating Python automations through natural language descriptions. Built with Electron and powered by Ollama's local AI models, AutoVibe provides a privacy-focused, offline-capable development environment.

### Why AutoVibe?

- 🔒 **100% Local & Private** - All AI processing happens on your machine
- ⚡ **Natural Language Coding** - Describe what you want, get working code
- 🎯 **Automation-Focused** - Optimized for creating Python automation scripts
- 🌐 **Built-in API** - RESTful API for external integrations
- 🚀 **One-Click Execution** - Run and test scripts instantly
- 💾 **Flexible Deployment** - Save scripts anywhere on your system

---

## 🚀 Features

### Core Capabilities

- **AI-Powered Code Generation** - Leverage local LLMs (Qwen, DeepSeek, etc.) to generate Python code from plain English descriptions
- **Intelligent Code Editor** - CodeMirror-based editor with syntax highlighting and Python support
- **Instant Save & Deploy** - Save generated scripts to any location on your filesystem
- **One-Click Execution** - Run Python scripts directly from the IDE with real-time output
- **Built-in API Server** - RESTful API for programmatic access and integrations
- **Hardware Detection** - Automatic model recommendations based on your system's GPU/RAM
- **Context-Aware Generation** - Uses templates and examples to improve code quality

### Technical Highlights

- **Framework**: Electron 39.x
- **Editor**: CodeMirror 5
- **AI Backend**: Ollama (local models)
- **API**: Express.js REST API
- **UI**: Modern, responsive design with glassmorphism effects
- **Package Size**: ~200MB

---

## 📋 Requirements

- **Operating System**: Windows 10/11 (64-bit), macOS, or Linux
- **Ollama**: Download from [ollama.ai](https://ollama.ai)
- **Python**: 3.8+ from [python.org](https://python.org)
- **RAM**: 8GB minimum (16GB+ recommended for larger models)
- **GPU**: Optional but recommended (NVIDIA RTX series for best performance)

---

## 🎯 Quick Start

### 1. Install Prerequisites

```bash
# Install Ollama
# Visit https://ollama.ai and download for your platform

# Pull a recommended model
ollama pull deepseek-coder:6.7b
# OR for better performance (requires more RAM/VRAM)
ollama pull qwen2.5-coder:32b
```

### 2. Clone and Install

```bash
# Clone the repository
git clone https://github.com/yourusername/autovibe.git
cd autovibe

# Navigate to app directory
cd app

# Install dependencies
npm install

# Start the application
npm start
```

### 3. Build for Production

```bash
# Package the application
npm run package

# Create distributable
npm run make
```

The built application will be in `app/out/make/`.

---

## 💻 Usage

### Basic Workflow

1. **Launch AutoVibe** - Start the application
2. **Describe Your Automation** - Type what you want in natural language
   - Example: "Create a script that monitors a folder and sends email alerts when new files appear"
3. **Review Generated Code** - AI generates Python code in the chat
4. **Apply to Editor** - Click "Apply to Editor" to load the code
5. **Save & Execute** - Save to a file and run it directly from the IDE

### Example Prompts

```
"Create a web scraper that extracts product prices from Amazon"
"Build a script that backs up my Documents folder to Google Drive daily"
"Make a Telegram bot that sends me weather updates every morning"
"Write a script to organize my downloads folder by file type"
```

---

## 🌐 API Server

AutoVibe includes a built-in REST API that starts automatically on port 3000.

### Quick API Example

```python
import requests

headers = {"X-API-Key": "your_api_key_here"}
response = requests.post(
    "http://localhost:3000/api/generate",
    json={"prompt": "Create a web scraper for news headlines"},
    headers=headers
)

print(response.json()["code"])
```

### API Endpoints

- `POST /api/generate` - Generate code from a prompt
- `POST /api/execute` - Execute Python code
- `GET /api/models` - List available Ollama models
- `GET /api/health` - Check API status

📖 **Full API Documentation**: See [`app/API-DOCUMENTATION.md`](app/API-DOCUMENTATION.md)

---

## 📁 Project Structure

```
autovibe/
├── app/                          # Main Electron application
│   ├── main.js                   # Electron main process
│   ├── renderer.js               # Renderer process logic
│   ├── preload.js                # Preload script
│   ├── index.html                # Main UI
│   ├── styles.css                # Application styles
│   ├── api-server.js             # Express API server
│   ├── api-config.json           # API configuration
│   ├── examples/                 # Example scripts
│   │   ├── api_example.py
│   │   └── joke_notifications.py
│   ├── templates/                # Code templates
│   ├── package.json              # Dependencies
│   ├── forge.config.js           # Electron Forge config
│   ├── README.md                 # App-specific README
│   ├── API-DOCUMENTATION.md      # API docs
│   └── API-DOCS.md               # Quick API reference
├── .gitignore                    # Git ignore rules
├── LICENSE                       # MIT License
├── README.md                     # This file
└── CONTRIBUTING.md               # Contribution guidelines
```

---

## 🛠️ Development

### Running in Development Mode

```bash
cd app
npm install
npm start
```

### Building from Source

```bash
# Install dependencies
npm install

# Run in development
npm start

# Package for distribution
npm run package

# Create installers
npm run make
```

### Customizing AI Models

Edit `app/api-config.json` or use the Settings UI (⚙️ icon) to:
- Change Ollama models
- Adjust temperature and context window
- Configure API keys
- Set custom system prompts

---

## 📚 Documentation

- **[User Guide](app/README.md)** - Detailed usage instructions
- **[API Documentation](app/API-DOCUMENTATION.md)** - Complete API reference
- **[Examples](app/examples/)** - Sample scripts and use cases
- **[Project Plan](plan.txt)** - Development roadmap and status

---

## 🤝 Contributing

We welcome contributions! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

### Quick Contribution Guide

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 🔒 Privacy & Security

- **100% Local Processing** - All AI inference happens on your machine
- **No Telemetry** - We don't collect any usage data
- **Offline Capable** - Works without internet after initial model download
- **API Key Protection** - API keys are stored locally and never transmitted

---

## 🆘 Troubleshooting

### Common Issues

**AutoVibe won't start?**
- Ensure you're on a supported OS (Windows 10/11, macOS, Linux)
- Try running as Administrator (Windows) or with sudo (Linux/macOS)
- Check that Node.js is installed

**AI not responding?**
- Install Ollama from [ollama.ai](https://ollama.ai)
- Pull a model: `ollama pull deepseek-coder:6.7b`
- Verify Ollama is running: `ollama list`
- Check Ollama service: `ollama serve`

**Scripts won't execute?**
- Install Python 3.8+ from [python.org](https://python.org)
- Verify Python is in PATH: `python --version`
- Check Python installation in Settings

**API not working?**
- Check Settings (⚙️) for your API key
- Ensure port 3000 is not in use
- Check firewall settings
- Verify API server is running (check status bar)

---

## 📦 Portable Installation

AutoVibe is fully portable! You can:
- Copy the entire folder to a USB drive
- Move it to any location on your PC
- Run it from cloud storage (Dropbox, OneDrive)
- No installation or registry entries required

Just keep all files together and run the executable.

---

## 🙏 Credits

AutoVibe is built with amazing open-source technologies:

- **[Electron](https://www.electronjs.org/)** - Cross-platform desktop apps
- **[CodeMirror](https://codemirror.net/)** - Code editor component
- **[Ollama](https://ollama.ai)** - Local AI model runtime
- **[Express.js](https://expressjs.com/)** - Web framework
- **[Marked.js](https://marked.js.org/)** - Markdown parser

See [`app/README.md`](app/README.md) for complete license information.

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🔗 Links

- **Documentation**: [app/README.md](app/README.md)
- **API Reference**: [app/API-DOCUMENTATION.md](app/API-DOCUMENTATION.md)
- **Issue Tracker**: [GitHub Issues](https://github.com/yourusername/autovibe/issues)
- **Discussions**: [GitHub Discussions](https://github.com/yourusername/autovibe/discussions)

---

<div align="center">

**Made with ⚡ by the AutoVibe Team**

If you find AutoVibe useful, please consider giving it a ⭐ on GitHub!

</div>
