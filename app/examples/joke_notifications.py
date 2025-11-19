"""
Desktop Joke Notification Automation
Sends random dad jokes as desktop notifications every minute
"""
import requests
import schedule
import time
from plyer import notification

def get_random_joke():
    """Fetch a random dad joke from the API"""
    try:
        response = requests.get('https://icanhazdadjoke.com/', 
                              headers={"Accept": "application/json"})
        if response.ok:
            return response.json()['joke']
        else:
            return "Why don't scientists trust atoms? Because they make up everything!"
    except Exception as e:
        print(f"Error fetching joke: {e}")
        return "Error fetching joke, but here's a classic: Why did the chicken cross the road?"

def send_notification():
    """Send a desktop notification with a random joke"""
    joke = get_random_joke()
    print(f"Sending joke: {joke}")
    
    notification.notify(
        title="😂 Here's Your Joke!",
        message=joke,
        app_name="Vibe Coder Jokes",
        timeout=10  # Notification stays for 10 seconds
    )

# Schedule the job to run every minute
schedule.every(1).minutes.do(send_notification)

print("🎭 Joke automation started!")
print("You'll receive a new joke every minute.")
print("Press Ctrl+C to stop.\n")

# Send first joke immediately
send_notification()

# Run the scheduler
while True:
    schedule.run_pending()
    time.sleep(1)
