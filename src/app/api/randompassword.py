from flask import Flask, request, jsonify
from flask_cors import CORS
import random
import string

app = Flask(__name__)
CORS(app)

@app.route('/api/randompassword', methods=['POST'])
def generate_random_password():
    try:
        data = request.get_json()
        length = data.get('length')

        if not isinstance(length, int) or length < 6 or length > 35:
            return jsonify({'error': 'Password length must be between 6 and 35 characters.'}), 400

        # Define characters that can be used in the password
        all_chars = string.ascii_letters + string.digits + '@#$%&*'

        # Generate a random password
        password = ''.join(random.choice(all_chars) for _ in range(length))

        return jsonify({'password': password})

    except Exception as e:
        return jsonify({'error': str(e)}), 400

def main():
    print("Starting Random Password API...")
    app.run(debug=True, port=5008)  # Running on a different port

if __name__ == '__main__':
    main()
