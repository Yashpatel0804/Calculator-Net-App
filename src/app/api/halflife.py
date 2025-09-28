from flask import Flask, request, jsonify
from flask_cors import CORS
import math

app = Flask(__name__)
CORS(app)  # Enable CORS

@app.route('/api/half-life', methods=['POST'])
def half_life():
    data = request.get_json()
    Nt = data.get('Nt')
    N0 = data.get('N0')
    t = data.get('t')
    t12 = data.get('t12')

    try:
        Nt = float(Nt) if Nt else None
        N0 = float(N0) if N0 else None
        t = float(t) if t else None
        t12 = float(t12) if t12 else None

        result = None

        if Nt is not None and N0 is not None and t is not None:
            # Calculate half-life
            result = t / (math.log(N0 / Nt) / math.log(2))
            return jsonify({"t12": round(result, 4)})

        elif N0 is not None and t12 is not None and t is not None:
            # Calculate remaining quantity
            result = N0 * (0.5 ** (t / t12))
            return jsonify({"Nt": round(result, 4)})

        elif Nt is not None and t12 is not None and t is not None:
            # Calculate initial quantity
            result = Nt / (0.5 ** (t / t12))
            return jsonify({"N0": round(result, 4)})

        elif Nt is not None and N0 is not None and t12 is not None:
            # Calculate time
            result = (math.log(N0 / Nt) / math.log(2)) * t12
            return jsonify({"t": round(result, 4)})

        else:
            return jsonify({"error": "Please provide any 3 values to calculate the 4th."}), 400

    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/half-life/conversion', methods=['POST'])
def convert_half_life():
    data = request.get_json()
    t12 = data.get('t12')
    tau = data.get('meanLifetime')
    lam = data.get('decayConstant')

    try:
        t12 = float(t12) if t12 else None
        tau = float(tau) if tau else None
        lam = float(lam) if lam else None

        result = {}

        if t12 is not None:
            lam = math.log(2) / t12
            tau = 1 / lam
            result = {
                "decayConstant": round(lam, 6),
                "meanLifetime": round(tau, 6),
                "convertedFrom": "Half-life"
            }
        elif tau is not None:
            lam = 1 / tau
            t12 = math.log(2) / lam
            result = {
                "decayConstant": round(lam, 6),
                "t12": round(t12, 6),
                "convertedFrom": "Mean Lifetime"
            }
        elif lam is not None:
            t12 = math.log(2) / lam
            tau = 1 / lam
            result = {
                "t12": round(t12, 6),
                "meanLifetime": round(tau, 6),
                "convertedFrom": "Decay Constant"
            }
        else:
            return jsonify({"error": "Please provide at least one value."}), 400

        return jsonify(result)

    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True)
