# Joke Notification Automation - Setup Instructions

## Prerequisites
You need to install the required Python packages first.

**Run this in your terminal (NOT in the Python editor):**
```bash
pip install requests schedule plyer
```

## How to Use

1. **Install dependencies** (see above)
2. **Run the script:**
   - Option A: Use the "Apply to Editor" button in chat, then click "Run"
   - Option B: Run from terminal: `python examples/joke_notifications.py`

3. **Stop the script:**
   - Press Ctrl+C in the terminal or stop button in the IDE

## What it does
- Fetches random dad jokes from https://icanhazdadjoke.com/
- Displays them as desktop notifications
- Runs every 1 minute (you can change this in the code)

## Customization
Edit `joke_notifications.py` to:
- Change notification frequency: `schedule.every(5).minutes.do(send_notification)`
- Change joke API: Replace the URL in `get_random_joke()`
- Change notification duration: Modify `timeout=10` parameter

## Troubleshooting
- **No notifications showing?** Make sure your OS allows notifications from Python
- **Import errors?** Run `pip install requests schedule plyer` again
- **API errors?** Check your internet connection
