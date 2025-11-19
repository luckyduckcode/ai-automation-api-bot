const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');
const APIServer = require('./api-server');

let apiServer;

function createWindow() {
    const win = new BrowserWindow({
        width: 1200,
        height: 800,
        backgroundColor: '#1e1e1e',
        webPreferences: {
            preload: path.join(__dirname, 'preload.js'),
            nodeIntegration: false,
            contextIsolation: true
        }
    });

    win.loadFile('index.html');
    win.webContents.openDevTools(); // For debugging

    // Start API server
    apiServer = new APIServer(win);
    apiServer.start().then(port => {
        console.log(`API Server started on port ${port}`);
        win.webContents.send('api-server-started', apiServer.getInfo());
    }).catch(err => {
        console.error('Failed to start API server:', err);
    });

    return win;
}

app.whenReady().then(() => {
    createWindow();

    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) {
            createWindow();
        }
    });

    ipcMain.on('message', async (event, payload) => {
        // Handle select-folder command
        if (typeof payload === 'object' && payload.type === 'select-folder') {
            const { dialog, BrowserWindow } = require('electron');
            const result = await dialog.showOpenDialog(BrowserWindow.getFocusedWindow(), {
                properties: ['openDirectory'],
                title: 'Select Deployment Folder'
            });
            if (!result.canceled && result.filePaths.length > 0) {
                event.reply('folder-selected', result.filePaths[0]);
            }
            return;
        }

        // Handle save-file command
        if (typeof payload === 'object' && payload.type === 'save-file') {
            const { dialog, BrowserWindow } = require('electron');
            const result = await dialog.showSaveDialog(BrowserWindow.getFocusedWindow(), {
                title: 'Save Python Script',
                defaultPath: payload.suggestedName || 'script.py',
                filters: [
                    { name: 'Python Files', extensions: ['py'] },
                    { name: 'All Files', extensions: ['*'] }
                ]
            });

            if (!result.canceled && result.filePath) {
                try {
                    fs.writeFileSync(result.filePath, payload.content);
                    event.reply('file-saved', {
                        path: result.filePath,
                        filename: path.basename(result.filePath)
                    });
                } catch (error) {
                    event.reply('file-save-error', error.message);
                }
            }
            return;
        }

        // Handle object payload (e.g. deploy)
        if (typeof payload === 'object' && payload.type === 'deploy') {
            const deploymentsDir = payload.targetDir || path.join(__dirname, 'deployments');
            if (!fs.existsSync(deploymentsDir)) {
                fs.mkdirSync(deploymentsDir, { recursive: true });
            }

            const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
            const filename = `script_${timestamp}.py`;
            const filePath = path.join(deploymentsDir, filename);

            fs.writeFileSync(filePath, payload.content);
            event.reply('ai-response', `System: Script deployed to ${filePath}`);
            return;
        }

        // Handle run command
        if (typeof payload === 'object' && payload.type === 'run') {
            const tempDir = path.join(app.getPath('userData'), 'temp_scripts');
            if (!fs.existsSync(tempDir)) {
                fs.mkdirSync(tempDir);
            }
            const tempFile = path.join(tempDir, 'temp_run.py');
            fs.writeFileSync(tempFile, payload.content);

            const { exec } = require('child_process');
            exec(`python "${tempFile}"`, (error, stdout, stderr) => {
                let output = "";
                if (error) {
                    output += `Error: ${error.message}\n`;
                }
                if (stderr) {
                    output += `Stderr: ${stderr}\n`;
                }
                if (stdout) {
                    output += `Stdout:\n${stdout}`;
                }
                if (!output) output = "Script finished with no output.";

                event.reply('ai-response', `**Execution Result:**\n\`\`\`\n${output}\n\`\`\``);
            });
            return;
        }

        // Handle check-hardware command
        if (typeof payload === 'object' && payload.type === 'check-hardware') {
            const si = require('systeminformation');
            try {
                const mem = await si.mem();
                const graphics = await si.graphics();

                const totalRamGB = Math.round(mem.total / 1024 / 1024 / 1024);
                let vramGB = 0;
                let gpuName = "Unknown GPU";

                if (graphics.controllers && graphics.controllers.length > 0) {
                    // Find the most powerful GPU (usually the one with most VRAM or discrete)
                    const gpu = graphics.controllers.find(c => c.vram > 0) || graphics.controllers[0];
                    vramGB = Math.round(gpu.vram / 1024); // VRAM is usually in MB
                    gpuName = gpu.model;
                }

                let recommendation = "";
                let models = [];

                if (vramGB >= 24) {
                    recommendation = "Excellent AI Workstation";
                    models = ["qwen2.5-coder:32b", "llama3:70b", "deepseek-coder:33b"];
                } else if (vramGB >= 12) {
                    recommendation = "High-End AI Capable";
                    models = ["qwen2.5-coder:14b", "mistral:7b", "gemma:7b"];
                } else if (vramGB >= 6 || totalRamGB >= 16) {
                    recommendation = "Mid-Range (Quantized Models)";
                    models = ["qwen2.5-coder:7b", "llama3:8b", "phi3:3.8b"];
                } else {
                    recommendation = "Entry Level (Small Models)";
                    models = ["qwen2.5-coder:1.5b", "tinyllama", "phi3:mini"];
                }

                const responseMsg = `**Hardware Scan:**\n- RAM: ${totalRamGB} GB\n- GPU: ${gpuName} (${vramGB} GB VRAM)\n\n**Verdict:** ${recommendation}\n**Suggested Models:** ${models.join(', ')}`;
                event.reply('ai-response', responseMsg);
                event.reply('hardware-result', `Verdict: ${recommendation}. Suggested: ${models.join(', ')}`);
            } catch (e) {
                console.error(e);
                event.reply('ai-response', "Error checking hardware: " + e.message);
                event.reply('hardware-result', "Error checking hardware.");
            }
            return;
        }

        // Handle get-models command
        if (typeof payload === 'object' && payload.type === 'get-models') {
            try {
                const response = await fetch('http://localhost:11434/api/tags');
                if (!response.ok) {
                    throw new Error('Failed to fetch models');
                }
                const data = await response.json();
                const models = data.models.map(m => m.name);
                event.reply('models-list', models);
            } catch (e) {
                console.error("Error fetching models:", e);
                event.reply('models-list', []); // Send empty list on error
            }
            return;
        }



        // Handle pull-model command
        if (typeof payload === 'object' && payload.type === 'pull-model') {
            const modelName = payload.model;
            try {
                event.reply('pull-progress', { status: 'starting', message: `Starting pull for ${modelName}...` });

                const response = await fetch('http://localhost:11434/api/pull', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ name: modelName, stream: false }) // Disable streaming for simplicity first
                });

                if (!response.ok) {
                    throw new Error(`Failed to pull model: ${response.statusText}`);
                }

                const data = await response.json();
                // With stream: false, it waits until done.
                if (data.status === 'success' || data.status === 'pulling manifest') {
                    // Note: Ollama API with stream:false returns a single JSON object when done? 
                    // Actually documentation says "If stream is set to false, the response will be a single JSON object containing the final status."
                }

                event.reply('pull-progress', { status: 'complete', message: `Successfully pulled ${modelName}!` });

                // Refresh models list automatically
                const tagsResponse = await fetch('http://localhost:11434/api/tags');
                const tagsData = await tagsResponse.json();
                const models = tagsData.models.map(m => m.name);
                event.reply('models-list', models);

            } catch (e) {
                console.error("Error pulling model:", e);
                event.reply('pull-progress', { status: 'error', message: `Error: ${e.message}` });
            }
            return;
        }

        const userMessage = payload;
        let MODEL = 'deepseek-coder:6.7b'; // Default

        // Handle /set-model command
        if (typeof userMessage === 'string' && userMessage.startsWith('/set-model ')) {
            const newModel = userMessage.replace('/set-model ', '').trim();
            console.log(`Model changed to: ${newModel}`);
            // In a real app, persist this. For now, just acknowledge.
            return;
        }

        let prompt = userMessage;

        // Simple Context Provider: @templates
        if (typeof userMessage === 'string' && userMessage.includes('@templates')) {
            try {
                const templatesDir = path.join(__dirname, 'templates');
                if (fs.existsSync(templatesDir)) {
                    const files = fs.readdirSync(templatesDir);
                    let context = "\n\nContext from templates:\n";

                    for (const file of files) {
                        if (file.endsWith('.py')) {
                            const content = fs.readFileSync(path.join(templatesDir, file), 'utf-8');
                            context += `\n--- ${file} ---\n${content}\n`;
                        }
                    }
                    prompt += context;
                }
            } catch (err) {
                console.error("Error reading templates:", err);
            }
        }

        try {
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
            event.reply('ai-response', data.message.content);
        } catch (error) {
            console.error('Ollama Error:', error);
            event.reply('ai-response', `Error connecting to Ollama: ${error.message}. Make sure Ollama is running and model '${MODEL}' is pulled.`);
        }
    });

    // API Server management
    ipcMain.on('get-api-info', (event) => {
        if (apiServer) {
            event.reply('api-info', apiServer.getInfo());
        }
    });

    ipcMain.on('generate-api-key', (event, name) => {
        if (apiServer) {
            const key = apiServer.generateAPIKey(name);
            event.reply('api-key-generated', { key, name });
        }
    });
});

app.on('window-all-closed', () => {
    if (apiServer) {
        apiServer.stop();
    }
    if (process.platform !== 'darwin') {
        app.quit();
    }
});

app.on('before-quit', () => {
    if (apiServer) {
        apiServer.stop();
    }
});
