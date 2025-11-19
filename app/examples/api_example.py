"""
Example: Using Vibe Coder API from Python
"""
import requests

# Configuration
API_KEY = "YOUR_API_KEY_HERE"  # Get this from Settings > API Server
BASE_URL = "http://localhost:3000"

headers = {"X-API-Key": API_KEY}

# Example 1: Generate code
print("=== Generating Code ===")
response = requests.post(
    f"{BASE_URL}/api/generate",
    json={"prompt": "Create a function to calculate fibonacci numbers"},
    headers=headers
)
if response.ok:
    print(response.json()["code"])
else:
    print(f"Error: {response.json()}")

# Example 2: Run code
print("\n=== Running Code ===")
code_to_run = """
def greet(name):
    return f"Hello, {name}!"

print(greet("World"))
"""

response = requests.post(
    f"{BASE_URL}/api/run",
    json={"code": code_to_run},
    headers=headers
)
if response.ok:
    print(response.json()["output"])
else:
    print(f"Error: {response.json()}")

# Example 3: Deploy script
print("\n=== Deploying Script ===")
script = """
print("This is my deployed script!")
"""

response = requests.post(
    f"{BASE_URL}/api/deploy",
    json={"code": script, "filename": "my_script.py"},
    headers=headers
)
if response.ok:
    print(f"Deployed to: {response.json()['path']}")
else:
    print(f"Error: {response.json()}")

# Example 4: Get API stats
print("\n=== API Stats ===")
response = requests.get(
    f"{BASE_URL}/api/stats",
    headers=headers
)
if response.ok:
    stats = response.json()
    print(f"Total Keys: {stats['totalKeys']}")
    print(f"Server Uptime: {stats['serverUptime']:.2f}s")
else:
    print(f"Error: {response.json()}")
