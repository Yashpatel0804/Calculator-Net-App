from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

SIZE_TO_OZ = {
    '12oz/330ml bottle': 12,
    '16oz/473ml can': 16,
    '22oz/650ml bomber': 22,
    '5oz/150ml cup': 5,
    '8oz glass': 8,
    '1.5oz/50ml shot': 1.5,
    '2oz double shot': 2,
    'Milliliter, ml': 0.0338,
    'Ounce, oz': 1,
}

@app.route('/calculate_bac', methods=['POST'])
def calculate_bac():
    data = request.get_json()
    gender = data.get('gender', 'male')
    weight = float(data.get('weight') or 0)
    weight_unit = data.get('weightUnit', 'pounds')
    hours = float(data.get('hours') or 0)
    minutes = float(data.get('minutes') or 0)

    if weight_unit == 'kilograms':
        weight *= 2.20462

    r = 0.73 if gender == 'male' else 0.66
    time = hours + minutes / 60

    drinks = [
        {'amount': data.get('beerAmount'), 'size': data.get('beerSize'), 'abv': data.get('beerABV')},
        {'amount': data.get('wineAmount'), 'size': data.get('wineSize'), 'abv': data.get('wineABV')},
        {'amount': data.get('liquorAmount'), 'size': data.get('liquorSize'), 'abv': data.get('liquorABV')},
        {'amount': data.get('otherAmount'), 'size': data.get('otherSize'), 'abv': data.get('otherABV')},
    ]

    total_alcohol_oz = 0
    for drink in drinks:
        try:
            if drink['amount'] and float(drink['amount']) > 0:
                size_oz = SIZE_TO_OZ.get(drink['size'], 0)
                abv = float(str(drink['abv']).strip('%').split('%')[0].replace(',', '').replace('light', '').strip())
                total_alcohol_oz += float(drink['amount']) * size_oz * (abv / 100)
        except:
            continue

    bac = ((total_alcohol_oz * 5.14) / (weight * r)) - (0.015 * time)
    final_bac = max(0, bac)
    time_to_sober = final_bac / 0.015

    return jsonify({
        'bac': round(final_bac, 3),
        'hoursToSober': round(time_to_sober, 1)
    })

if __name__ == '__main__':
    app.run(debug=True)
