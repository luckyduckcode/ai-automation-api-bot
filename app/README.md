# AutoVibe - AI Automation IDE

**Version 1.0.0**

AutoVibe is a powerful, AI-driven automation IDE that lets you create Python scripts using natural language. Built with Electron, powered by Ollama.

---

## 🚀 Features

- ⚡ **AI-Powered Code Generation** - Describe automations in plain English
- 💾 **Instant Save & Deploy** - Save scripts anywhere on your system
- ▶ **One-Click Execution** - Run Python scripts directly from the IDE
- 🌐 **Built-in API Server** - RESTful API for external integrations
- 🤖 **Ollama Integration** - Local AI models for privacy and speed
- 📂 **Flexible File Management** - Choose where to save your automations
- 🎨 **Modern UI** - Beautiful, responsive interface

---

## 📋 Requirements

- **Windows 10/11** (64-bit)
- **Ollama** - Download from [ollama.ai](https://ollama.ai)
- **Python 3.8+** - Download from [python.org](https://python.org)

---

## 🎯 Quick Start

1. **Install Ollama** and pull a model:
   ```bash
   ollama pull deepseek-coder:6.7b
   ```

2. **Launch AutoVibe.exe**

3. **Start Creating** - Type your automation idea in the chat!

---

## 🌐 API Server

AutoVibe includes a built-in REST API server that starts automatically.

- **Base URL**: `http://localhost:3000`
- **Authentication**: API Key (get from Settings ⚙️)
- **Documentation**: See `API-DOCUMENTATION.md`

### Quick API Example:
```python
import requests

headers = {"X-API-Key": "your_api_key_here"}
response = requests.post(
    "http://localhost:3000/api/generate",
    json={"prompt": "Create a web scraper"},
    headers=headers
)
print(response.json()["code"])
```

---

## 📄 License

**MIT License**

Copyright (c) 2025 AutoVibe

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

---

## 🙏 Credits & Third-Party Licenses

AutoVibe is built with the following open-source technologies:

### Core Technologies

**Electron** - MIT License
- Copyright (c) Electron contributors
- https://github.com/electron/electron

**Node.js** - MIT License
- Copyright Node.js contributors
- https://nodejs.org

**CodeMirror 5** - MIT License
- Copyright (C) 2017 by Marijn Haverbeke and others
- https://codemirror.net

**Express.js** - MIT License
- Copyright (c) 2009-2014 TJ Holowaychuk
- https://expressjs.com

**Marked.js** - MIT License
- Copyright (c) 2018+, MarkedJS
- https://marked.js.org

### Additional Dependencies

**cors** - MIT License
- https://github.com/expressjs/cors

**uuid** - MIT License
- https://github.com/uuidjs/uuid

**systeminformation** - MIT License
- Copyright (c) 2014-2024 Sebastian Hildebrandt
- https://github.com/sebhildebrandt/systeminformation

### AI Integration

**Ollama** - MIT License
- https://ollama.ai
- Local AI model runtime

### Fonts

**Inter** - SIL Open Font License 1.1
- Copyright 2020 The Inter Project Authors
- https://rsms.me/inter/

**Fira Code** - SIL Open Font License 1.1
- Copyright (c) 2014, The Fira Code Project Authors
- https://github.com/tonsky/FiraCode

---

## 📚 Documentation

- **User Guide**: See this README
- **API Documentation**: `API-DOCUMENTATION.md`
- **Examples**: `examples/` folder

---

## 🆘 Support

### Common Issues

**AutoVibe won't start?**
- Ensure you're on Windows 10/11 64-bit
- Try running as Administrator

**AI not responding?**
- Install Ollama: https://ollama.ai
- Pull a model: `ollama pull deepseek-coder:6.7b`
- Verify Ollama is running: `ollama list`

**Scripts won't execute?**
- Install Python: https://python.org
- Verify Python is in PATH: `python --version`

**API not working?**
- Check Settings (⚙️) for your API key
- Ensure port 3000 is not in use
- Check firewall settings

---

## 🔒 Privacy

- **100% Local** - All AI processing happens on your machine
- **No Telemetry** - We don't collect any data
- **Offline Capable** - Works without internet (after model download)

---

## 🛠️ Technical Details

- **Framework**: Electron 33.x
- **UI**: HTML5, CSS3, JavaScript
- **Editor**: CodeMirror 5
- **API**: Express.js REST API
- **AI**: Ollama local models
- **Package Size**: ~200MB

---

## 📦 Portable Installation

AutoVibe is fully portable! You can:
- Copy the entire folder to a USB drive
- Move it to any location on your PC
- Run it from cloud storage (Dropbox, OneDrive)
- No installation or registry entries required

Just keep all files in the folder together and run `AutoVibe.exe`

---

## 🔄 Updates

Check for updates at: [Your update URL here]

---

**Made with ⚡ by the AutoVibe Team**

For more information, visit: [Your website here]
