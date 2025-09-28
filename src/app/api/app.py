import subprocess

# List of API files to run
api_files = [
    "average.py",
    "basic.py",
    "circle.py",
    "exponent.py",
    "log.py",
    "percentage.py",
    "randomnumber.py",
    "randompassword.py",
    "roots.py",
    "age.py",
    "standarddevi.py",
    "brasize.py",
    
]

# Start each API as a separate subprocess
processes = []
for api in api_files:
    p = subprocess.Popen(["python", api])
    processes.append(p)

# Keep the main process running
try:
    for p in processes:
        p.wait()
except KeyboardInterrupt:
    for p in processes:
        p.terminate()
