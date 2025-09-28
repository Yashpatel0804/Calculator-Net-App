from flask import Flask, request, jsonify
import math
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

def du_bois(w, h):
    return 0.007184 * w**0.425 * h**0.725

def mosteller(w, h):
    return math.sqrt((w * h) / 3600)

def haycock(w, h):
    return 0.024265 * w**0.5378 * h**0.3964

def gehan_george(w, h):
    return 0.0235 * w**0.51456 * h**0.42246

def boyd(w, h):
    return 0.0003207 * h**0.3 * (1000 * w)**(0.7285 - 0.0188 * math.log10(1000 * w))

def fujimoto(w, h):
    return 0.008883 * w**0.444 * h**0.663

def takahira(w, h):
    return 0.007241 * w**0.425 * h**0.725

def schlich(w, h, gender):
    if gender == 'male':
        return 0.000579479 * w**0.38 * h**1.24
    else:
        return 0.000975482 * w**0.46 * h**1.08

@app.route('/calculate-bsa', methods=['POST'])
def calculate_bsa():
    data = request.json
    weight = float(data.get('weight'))
    height_cm = float(data.get('height'))
    gender = data.get('gender', 'male')

    results = []
    formulas = [
        ("Du Bois", du_bois(weight, height_cm)),
        ("Mosteller", mosteller(weight, height_cm)),
        ("Haycock", haycock(weight, height_cm)),
        ("Gehan & George", gehan_george(weight, height_cm)),
        ("Boyd", boyd(weight, height_cm)),
        ("Fujimoto", fujimoto(weight, height_cm)),
        ("Takahira", takahira(weight, height_cm)),
        ("Schlich", schlich(weight, height_cm, gender))
    ]

    for name, bsa in formulas:
        results.append({
            "name": name,
            "m2": round(bsa, 2),
            "ft2": round(bsa * 10.7639, 2),
            "in2": round(bsa * 1550)
        })

    return jsonify(results)

if __name__ == '__main__':
    app.run(debug=True)
