console.log("=== RENDERER.JS STARTING ===");
console.log("CodeMirror available:", typeof CodeMirror !== 'undefined');
console.log("marked available:", typeof marked !== 'undefined');
console.log("electronAPI available:", typeof window.electronAPI !== 'undefined');

// Initialize CodeMirror
const editorTextArea = document.getElementById('code-editor');
console.log("Editor textarea found:", editorTextArea !== null);

if (!editorTextArea) {
    console.error("CRITICAL: code-editor textarea not found!");
}

if (typeof CodeMirror === 'undefined') {
    console.error("CRITICAL: CodeMirror not loaded!");
}

const editor = CodeMirror.fromTextArea(editorTextArea, {
    mode: 'python',
    theme: 'dracula',
    lineNumbers: true,
    autoCloseBrackets: true,
    indentUnit: 4
});

editor.setSize("100%", "100%");
console.log("CodeMirror initialized successfully");

// Variables
let currentDeployDir = null;

// Chat Logic
const chatInput = document.getElementById('chat-input');
const sendBtn = document.getElementById('send-btn');
const chatHistory = document.getElementById('chat-history');
const loadingIndicator = document.getElementById('loading-indicator');

function addMessage(content, isUser = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUser ? 'user' : 'ai'}`;

    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';

    if (isUser) {
        contentDiv.textContent = content;
    } else {
        contentDiv.innerHTML = marked.parse(content);

        const codeBlocks = contentDiv.querySelectorAll('pre code');
        codeBlocks.forEach((block) => {
            const pre = block.parentNode;
            const wrapper = document.createElement('div');
            wrapper.className = 'code-block-wrapper';

            const header = document.createElement('div');
            header.className = 'code-block-header';

            const applyBtn = document.createElement('button');
            applyBtn.className = 'apply-code-btn';
            applyBtn.textContent = 'Apply to Editor';
            applyBtn.onclick = () => {
                editor.setValue(block.textContent);
            };

            header.appendChild(applyBtn);
            pre.parentNode.insertBefore(wrapper, pre);
            wrapper.appendChild(header);
            wrapper.appendChild(pre);
        });
    }

    messageDiv.appendChild(contentDiv);
    chatHistory.appendChild(messageDiv);
    chatHistory.scrollTop = chatHistory.scrollHeight;
}

sendBtn.addEventListener('click', () => {
    const text = chatInput.value.trim();
    if (text) {
        addMessage(text, true);
        chatInput.value = '';
        if (loadingIndicator) loadingIndicator.style.display = 'flex';

        if (text.startsWith('/deploy')) {
            const code = editor.getValue();
            if (window.electronAPI) {
                window.electronAPI.sendMessage({ type: 'deploy', content: code, targetDir: currentDeployDir });
                addMessage("System: Deploying script...");
                if (loadingIndicator) loadingIndicator.style.display = 'none';
            }
        } else {
            if (window.electronAPI) {
                window.electronAPI.sendMessage(text);
            }
        }
    }
});

chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendBtn.click();
    }
});

// Run Button
const runBtn = document.getElementById('run-btn');
runBtn.addEventListener('click', () => {
    const code = editor.getValue();
    if (code.trim()) {
        addMessage("System: Running script...", true);
        if (window.electronAPI) {
            window.electronAPI.sendMessage({ type: 'run', content: code });
        }
    } else {
        addMessage("System: Editor is empty.", true);
    }
});

// Folder Selection
const selectFolderBtn = document.getElementById('select-folder-btn');
const fileInfo = document.getElementById('file-info');

selectFolderBtn.addEventListener('click', () => {
    if (window.electronAPI) {
        window.electronAPI.sendMessage({ type: 'select-folder' });
    }
});

// Save Button
const saveBtn = document.getElementById('save-btn');
if (saveBtn) {
    saveBtn.addEventListener('click', () => {
        const code = editor ? editor.getValue() : "";
        if (code.trim()) {
            // Suggest filename based on first line or default
            let suggestedName = 'script.py';
            const firstLine = code.split('\n')[0];
            if (firstLine.includes('"""') || firstLine.includes('#')) {
                const match = firstLine.match(/[a-zA-Z_][a-zA-Z0-9_]*/);
                if (match) suggestedName = match[0] + '.py';
            }

            if (window.electronAPI) {
                window.electronAPI.sendMessage({
                    type: 'save-file',
                    content: code,
                    suggestedName: suggestedName
                });
            }
        } else {
            addMessage("System: Editor is empty. Nothing to save.", true);
        }
    });
}

// Settings Modal
const modal = document.getElementById("settings-modal");
const settingsBtn = document.getElementById("settings-btn");
const closeModalSpan = document.getElementsByClassName("close-modal")[0];
const saveSettingsBtn = document.getElementById("save-settings-btn");
const modelSelect = document.getElementById("model-select");
const startCodingBtn = document.getElementById('start-coding-btn');

settingsBtn.addEventListener('click', function () {
    modal.style.display = "block";
    if (window.electronAPI) {
        window.electronAPI.sendMessage({ type: 'get-models' });
    }
});

closeModalSpan.addEventListener('click', function () {
    modal.style.display = "none";
});

window.addEventListener('click', function (event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
});

saveSettingsBtn.addEventListener('click', function () {
    const newModel = modelSelect.value;
    if (window.electronAPI) {
        window.electronAPI.sendMessage(`/set-model ${newModel}`);
        addMessage(`System: Model preference set to ${newModel}`);

        const originalText = saveSettingsBtn.textContent;
        saveSettingsBtn.textContent = "Saved!";
        saveSettingsBtn.style.backgroundColor = "#00e676";
        setTimeout(() => {
            saveSettingsBtn.textContent = originalText;
            saveSettingsBtn.style.backgroundColor = "";
        }, 1000);
    }
});

startCodingBtn.addEventListener('click', function () {
    modal.style.display = "none";
});

// Hardware & Model Management
const checkHardwareBtn = document.getElementById('check-hardware-btn');
const hardwareSuggestions = document.getElementById('hardware-suggestions');
const refreshModelsBtn = document.getElementById('refresh-models-btn');
const pullModelBtn = document.getElementById('pull-model-btn');
const pullModelInput = document.getElementById('pull-model-input');
const pullStatus = document.getElementById('pull-status');

checkHardwareBtn.addEventListener('click', function () {
    hardwareSuggestions.textContent = "Scanning hardware...";
    if (window.electronAPI) {
        window.electronAPI.sendMessage({ type: 'check-hardware' });
    }
});

refreshModelsBtn.addEventListener('click', () => {
    modelSelect.innerHTML = '<option>Refreshing...</option>';
    if (window.electronAPI) {
        window.electronAPI.sendMessage({ type: 'get-models' });
    }
});

pullModelBtn.addEventListener('click', () => {
    const modelName = pullModelInput.value.trim();
    if (modelName) {
        pullStatus.textContent = "Requesting pull...";
        pullStatus.style.color = "#b0b0b0";
        if (window.electronAPI) {
            window.electronAPI.sendMessage({ type: 'pull-model', model: modelName });
        }
    }
});

// IPC Listeners
if (window.electronAPI) {
    window.electronAPI.onResponse((response) => {
        if (loadingIndicator) loadingIndicator.style.display = 'none';
        addMessage(response);
    });

    window.electronAPI.onHardwareResult((result) => {
        hardwareSuggestions.textContent = result;
        hardwareSuggestions.style.color = "#00e676";
    });

    window.electronAPI.onModelsList((models) => {
        modelSelect.innerHTML = '';
        if (models.length === 0) {
            const option = document.createElement('option');
            option.text = "No models found (check Ollama)";
            modelSelect.add(option);
            return;
        }
        models.forEach(model => {
            const option = document.createElement('option');
            option.value = model;
            option.text = model;
            if (model.includes('deepseek-coder:6.7b')) {
                option.selected = true;
            }
            modelSelect.add(option);
        });
    });

    window.electronAPI.onPullProgress((data) => {
        pullStatus.textContent = data.message;
        if (data.status === 'complete') {
            pullStatus.style.color = "#00e676";
            pullModelInput.value = '';
        } else if (data.status === 'error') {
            pullStatus.style.color = "#ff5252";
        } else {
            pullStatus.style.color = "#b0b0b0";
        }
    });

    window.electronAPI.onFolderSelected((path) => {
        currentDeployDir = path;
        fileInfo.textContent = `📂 ${path}`;
        fileInfo.style.color = "#00e676";
    });

    window.electronAPI.onFileSaved((data) => {
        addMessage(`System: ✅ File saved to ${data.path}`);
        fileInfo.textContent = `📄 ${data.filename}`;
        fileInfo.style.color = "#00e676";
    });

    window.electronAPI.onFileSaveError((error) => {
        addMessage(`System: ❌ Error saving file: ${error}`, true);
    });

    // API Server UI
    let currentAPIKey = null;

    window.electronAPI.onAPIServerStarted((info) => {
        document.getElementById('api-server-url').textContent = info.url;
        if (info.apiKeys && info.apiKeys.length > 0) {
            currentAPIKey = info.apiKeys[0];
            document.getElementById('api-key-display').textContent = currentAPIKey;
        }
    });

    window.electronAPI.onAPIInfo((info) => {
        document.getElementById('api-server-url').textContent = info.url;
        if (info.apiKeys && info.apiKeys.length > 0) {
            currentAPIKey = info.apiKeys[0];
            document.getElementById('api-key-display').textContent = currentAPIKey;
        }
    });

    window.electronAPI.onAPIKeyGenerated((data) => {
        currentAPIKey = data.key;
        document.getElementById('api-key-display').textContent = data.key;
        addMessage(`System: New API key generated: ${data.name}`);
    });

    const copyAPIKeyBtn = document.getElementById('copy-api-key-btn');
    if (copyAPIKeyBtn) {
        copyAPIKeyBtn.addEventListener('click', () => {
            if (currentAPIKey) {
                navigator.clipboard.writeText(currentAPIKey);
                copyAPIKeyBtn.textContent = '✓ Copied!';
                setTimeout(() => {
                    copyAPIKeyBtn.textContent = '📋 Copy';
                }, 2000);
            }
        });
    }

    const generateNewKeyBtn = document.getElementById('generate-new-key-btn');
    if (generateNewKeyBtn) {
        generateNewKeyBtn.addEventListener('click', () => {
            const keyName = prompt('Enter a name for this API key:', 'My App');
            if (keyName) {
                window.electronAPI.generateAPIKey(keyName);
            }
        });
    }

    // Request API info on load
    if (window.electronAPI.getAPIInfo) {
        window.electronAPI.getAPIInfo();
    }
}
