from flask import Flask, request, jsonify
from flask_cors import CORS
import math

app = Flask(__name__)
CORS(app)

@app.route('/api/gfr/adult', methods=['POST'])
def calculate_gfr_adult():
    data = request.json
    creatinine = float(data['creatinine'])
    age = float(data['age'])
    gender = data['gender']
    race = data['race']
    unit = data['unit']

    # Unit conversion
    if unit == 'µmol/L':
        creatinine = creatinine / 88.4

    # MDRD
    mdrd = 175 * (creatinine ** -1.154) * (age ** -0.203)
    if gender == 'female':
        mdrd *= 0.742
    if race == 'black':
        mdrd *= 1.212

    # CKD-EPI
    k = 0.7 if gender == 'female' else 0.9
    alpha = -0.329 if gender == 'female' else -0.411
    min_scr = min(creatinine / k, 1)
    max_scr = max(creatinine / k, 1)
    ckd = 141 * (min_scr ** alpha) * (max_scr ** -1.209) * (0.993 ** age)
    if gender == 'female':
        ckd *= 1.018
    if race == 'black':
        ckd *= 1.159

    # Mayo
    if creatinine <= 0.8:
        mayo = 107.3 / (creatinine / 0.8)
    else:
        mayo = 107.3 / ((creatinine / 0.8) ** 1.5)
    mayo *= (0.996 ** age)

    return jsonify({
        "mdrd": round(mdrd, 1),
        "ckd": round(ckd, 1),
        "mayo": round(mayo, 1)
    })

@app.route('/api/gfr/child', methods=['POST'])
def calculate_gfr_child():
    data = request.json
    creatinine = float(data['creatinine'])
    height = float(data['height'])
    unit = data['unit']
    height_unit = data['heightUnit']

    # Convert height to cm
    if height_unit == 'inch':
        height *= 2.54

    # Convert creatinine to mg/dL
    if unit == 'µmol/L':
        creatinine = creatinine / 88.4

    if creatinine == 0:
        return jsonify({"error": "Creatinine cannot be zero"}), 400

    gfr = (0.413 * height) / creatinine
    return jsonify({"result": round(gfr, 1)})

if __name__ == '__main__':
    app.run(debug=True)
