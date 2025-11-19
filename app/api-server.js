const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

class APIServer {
    constructor(mainWindow) {
        this.app = express();
        this.mainWindow = mainWindow;
        this.port = 3000;
        this.apiKeys = new Map();
        this.requestLog = [];
        this.configPath = path.join(__dirname, 'api-config.json');

        this.loadConfig();
        this.setupMiddleware();
        this.setupRoutes();
    }

    loadConfig() {
        try {
            if (fs.existsSync(this.configPath)) {
                const config = JSON.parse(fs.readFileSync(this.configPath, 'utf-8'));
                this.apiKeys = new Map(config.apiKeys || []);
                this.port = config.port || 3000;
            } else {
                // Generate initial API key
                const initialKey = this.generateAPIKey('default');
                this.saveConfig();
            }
        } catch (error) {
            console.error('Error loading API config:', error);
        }
    }

    saveConfig() {
        const config = {
            port: this.port,
            apiKeys: Array.from(this.apiKeys.entries())
        };
        fs.writeFileSync(this.configPath, JSON.stringify(config, null, 2));
    }

    generateAPIKey(name = 'unnamed') {
        const key = `vck_${uuidv4().replace(/-/g, '')}`;
        this.apiKeys.set(key, {
            name,
            createdAt: new Date().toISOString(),
            lastUsed: null,
            requestCount: 0
        });
        this.saveConfig();
        return key;
    }

    validateAPIKey(req, res, next) {
        const apiKey = req.headers['x-api-key'];

        if (!apiKey) {
            return res.status(401).json({ error: 'API key required. Include X-API-Key header.' });
        }

        const keyData = this.apiKeys.get(apiKey);
        if (!keyData) {
            return res.status(403).json({ error: 'Invalid API key' });
        }

        // Update usage stats
        keyData.lastUsed = new Date().toISOString();
        keyData.requestCount++;

        req.apiKeyData = keyData;
        next();
    }

    setupMiddleware() {
        this.app.use(cors());
        this.app.use(express.json());

        // Logging middleware
        this.app.use((req, res, next) => {
            const logEntry = {
                timestamp: new Date().toISOString(),
                method: req.method,
                path: req.path,
                ip: req.ip
            };
            this.requestLog.push(logEntry);
            if (this.requestLog.length > 100) this.requestLog.shift();
            next();
        });
    }

    setupRoutes() {
        // Health check (no auth required)
        this.app.get('/health', (req, res) => {
            res.json({
                status: 'ok',
                version: '1.0.0',
                uptime: process.uptime()
            });
        });

        // API Key management
        this.app.post('/api/keys/generate', this.validateAPIKey.bind(this), (req, res) => {
            const { name } = req.body;
            const newKey = this.generateAPIKey(name || 'api-generated');
            res.json({
                apiKey: newKey,
                message: 'API key generated successfully'
            });
        });

        this.app.get('/api/keys', this.validateAPIKey.bind(this), (req, res) => {
            const keys = Array.from(this.apiKeys.entries()).map(([key, data]) => ({
                key: key.substring(0, 12) + '...',
                ...data
            }));
            res.json({ keys });
        });

        // AI Code Generation
        this.app.post('/api/generate', this.validateAPIKey.bind(this), async (req, res) => {
            const { prompt, model } = req.body;

            if (!prompt) {
                return res.status(400).json({ error: 'Prompt is required' });
            }

            try {
                const MODEL = model || 'deepseek-coder:6.7b';
                const response = await fetch('http://localhost:11434/api/chat', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        model: MODEL,
                        messages: [{ role: 'user', content: prompt }],
                        stream: false
                    })
                });

                if (!response.ok) {
                    throw new Error(`Ollama API Error: ${response.statusText}`);
                }

                const data = await response.json();
                res.json({
                    code: data.message.content,
                    model: MODEL
                });
            } catch (error) {
                res.status(500).json({ error: error.message });
            }
        });

        // Run Python code
        this.app.post('/api/run', this.validateAPIKey.bind(this), (req, res) => {
            const { code } = req.body;

            if (!code) {
                return res.status(400).json({ error: 'Code is required' });
            }

            const tempDir = path.join(__dirname, 'temp_api_runs');
            if (!fs.existsSync(tempDir)) {
                fs.mkdirSync(tempDir);
            }

            const tempFile = path.join(tempDir, `run_${Date.now()}.py`);
            fs.writeFileSync(tempFile, code);

            exec(`python "${tempFile}"`, (error, stdout, stderr) => {
                let output = {};
                if (error) output.error = error.message;
                if (stderr) output.stderr = stderr;
                if (stdout) output.stdout = stdout;

                // Clean up
                try { fs.unlinkSync(tempFile); } catch (e) { }

                res.json({ output });
            });
        });

        // Deploy script
        this.app.post('/api/deploy', this.validateAPIKey.bind(this), (req, res) => {
            const { code, filename } = req.body;

            if (!code) {
                return res.status(400).json({ error: 'Code is required' });
            }

            const deploymentsDir = path.join(__dirname, 'deployments');
            if (!fs.existsSync(deploymentsDir)) {
                fs.mkdirSync(deploymentsDir);
            }

            const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
            const fname = filename || `api_script_${timestamp}.py`;
            const filePath = path.join(deploymentsDir, fname);

            fs.writeFileSync(filePath, code);
            res.json({
                message: 'Script deployed successfully',
                path: filePath,
                filename: fname
            });
        });

        // Get API stats
        this.app.get('/api/stats', this.validateAPIKey.bind(this), (req, res) => {
            res.json({
                totalKeys: this.apiKeys.size,
                recentRequests: this.requestLog.slice(-20),
                serverUptime: process.uptime()
            });
        });

        // Editor content (for IDE integration)
        this.app.get('/api/editor', this.validateAPIKey.bind(this), (req, res) => {
            // Send request to renderer to get editor content
            this.mainWindow.webContents.send('api-get-editor');

            // Wait for response (simplified - in production use proper async handling)
            setTimeout(() => {
                res.json({ content: this.lastEditorContent || '' });
            }, 100);
        });

        this.app.post('/api/editor', this.validateAPIKey.bind(this), (req, res) => {
            const { content } = req.body;
            this.mainWindow.webContents.send('api-set-editor', content);
            res.json({ message: 'Editor content updated' });
        });
    }

    start() {
        return new Promise((resolve, reject) => {
            this.server = this.app.listen(this.port, () => {
                console.log(`API Server running on http://localhost:${this.port}`);
                resolve(this.port);
            }).on('error', (err) => {
                if (err.code === 'EADDRINUSE') {
                    this.port++;
                    this.start().then(resolve).catch(reject);
                } else {
                    reject(err);
                }
            });
        });
    }

    stop() {
        if (this.server) {
            this.server.close();
        }
    }

    getInfo() {
        return {
            port: this.port,
            url: `http://localhost:${this.port}`,
            apiKeys: Array.from(this.apiKeys.keys()),
            requestCount: this.requestLog.length
        };
    }
}

module.exports = APIServer;
