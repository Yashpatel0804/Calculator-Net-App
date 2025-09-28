# app.py
from flask import Flask
from flask_cors import CORS
from routes import register_blueprints

app = Flask(__name__)
CORS(app)  # Allow requests from frontend

register_blueprints(app)  # Register all calculators

if __name__ == '__main__':
    app.run(debug=True, port=5000)
