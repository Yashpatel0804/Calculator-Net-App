from flask import Flask, request, jsonify
from flask_cors import CORS  # Import CORS
import random

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

@app.route('/api/randomnumber', methods=['POST'])
def generate_random_number():
    try:
        data = request.get_json()
        lower = data.get('lower')
        upper = data.get('upper')

        if not isinstance(lower, int) or not isinstance(upper, int):
            raise ValueError('Both lower and upper limits must be integers.')

        if lower >= upper:
            raise ValueError('Lower limit must be less than upper limit.')

        random_num = random.randint(lower, upper)
        return jsonify({'random_number': random_num})

    except Exception as e:
        return jsonify({'error': str(e)}), 400

def main():
    print("Starting Random Number API...")
    app.run(debug=True, port=5007)  # Running on a different port

if __name__ == '__main__':
    main()
