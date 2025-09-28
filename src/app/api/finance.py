from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Enable CORS for all origins

@app.route('/api/calculate', methods=['POST'])
def calculate():
    data = request.get_json()

    try:
        fv = float(data.get('fv') or 0)
        pmt = float(data.get('pmt') or 0)
        iy = float(data.get('iy') or 0) / 100  # convert percent to decimal
        n = float(data.get('n') or 0)
        pv = float(data.get('pv') or 0)

        # Financial formula for Present Value
        if iy == 0:
            pv_calc = -(pmt * n + fv)
        else:
            pv_calc = -(pmt * (1 - (1 + iy) ** (-n)) / iy + fv / (1 + iy) ** n)

        result = {
            "calculated_pv": round(pv_calc, 2),
            "inputs": {
                "fv": fv,
                "pmt": pmt,
                "iy_percent": iy * 100,
                "n": n,
                "pv_input": pv
            }
        }

        return jsonify(result)

    except Exception as e:
        return jsonify({"error": str(e)}), 400


if __name__ == '__main__':
    app.run(port=5000, debug=True)
