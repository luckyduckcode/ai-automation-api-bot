"""
VIBE CODER APP - COMPLETE TEST GUIDE
=====================================

📋 TEST INSTRUCTIONS:
Follow these steps to verify the Vibe Coder IDE works perfectly!

STEP 1: Prepare Test Environment
---------------------------------
1. Make sure Ollama is running
2. Open the Vibe Coder IDE (it should already be running)
3. Create test folder: C:\Users\tenna\Desktop\jokeautomation

STEP 2: Test AI Code Generation
--------------------------------
In the Vibe Coder chat, type:
"Create a Python script that sends desktop notifications with random dad jokes every 2 minutes"

Expected: AI generates Python code with:
- requests library for API calls
- schedule library for timing
- plyer for notifications
- Error handling

STEP 3: Test "Apply to Editor"
-------------------------------
1. Look for the "Apply to Editor" button in the AI response
2. Click it
Expected: Code appears in the editor on the right side

STEP 4: Test "Save" Feature
----------------------------
1. Click the "💾 Save" button in the toolbar
2. Navigate to: C:\Users\tenna\Desktop\jokeautomation
3. Name the file: joke_bot.py
4. Click Save

Expected: 
- File saved successfully
- Status bar shows: "📄 joke_bot.py"
- Chat shows: "✅ File saved to C:\Users\tenna\Desktop\jokeautomation\joke_bot.py"

STEP 5: Install Dependencies
-----------------------------
Open a terminal and run:
pip install requests schedule plyer

STEP 6: Test "Run" Feature
---------------------------
1. Click the "▶ Run" button in the toolbar
Expected:
- Chat shows: "System: Running script..."
- Output appears in chat
- Desktop notification pops up with a joke!

STEP 7: Test Folder Selection
------------------------------
1. Click the "📂" button
2. Select a different folder
Expected: File info updates to show new folder path

STEP 8: Test Settings
----------------------
1. Click "⚙️" Settings button
2. Check "Ollama Model" dropdown
3. Check "API Server" section shows running status
4. Copy the API key
Expected: All settings display correctly

STEP 9: Test API Server
------------------------
Open PowerShell and run:
curl http://localhost:3000/health

Expected: Returns {"status":"ok",...}

✅ SUCCESS CRITERIA:
-------------------
- ✅ AI generates code
- ✅ Code appears in editor
- ✅ File saves to selected folder
- ✅ Script runs and shows output
- ✅ Desktop notification appears
- ✅ All buttons work
- ✅ API server responds

📝 SAMPLE CODE (if you want to manually test):
"""

import requests
from plyer import notification

def test_joke():
    response = requests.get('https://icanhazdadjoke.com/', 
                          headers={"Accept": "application/json"})
    joke = response.json()['joke']
    
    notification.notify(
        title="😂 Vibe Coder Test",
        message=joke,
        timeout=10
    )
    print(f"✅ Joke sent: {joke}")

if __name__ == "__main__":
    test_joke()
