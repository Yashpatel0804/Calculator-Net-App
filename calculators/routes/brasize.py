from flask import Blueprint, request, jsonify

brasize_blueprint = Blueprint('brasize', __name__)

@brasize_blueprint.route('/api/calculate-bra-size', methods=['POST'])
def calculate_bra_size():
    data = request.get_json()
    band = float(data.get('band', 0))
    bust = float(data.get('bust', 0))
    unit = data.get('unit', 'inches')

    if unit == 'cm':
        band /= 2.54
        bust /= 2.54

    band = round(band)
    bust = round(bust)

    if not band or not bust or band <= 0 or bust <= 0:
        return jsonify({'error': 'Invalid input'}), 400

    cup_sizes = ['AA', 'A', 'B', 'C', 'D', 'DD', 'DDD/E', 'F', 'G', 'H']
    diff = bust - band
    cup_index = max(0, min(int(diff), len(cup_sizes) - 1))

    us_size = f"{band}{cup_sizes[cup_index]}"
    uk_size = us_size
    eu_size = f"{band + 4}{cup_sizes[cup_index]}"

    return jsonify({'usSize': us_size, 'ukSize': uk_size, 'euSize': eu_size})


@brasize_blueprint.route('/api/convert-bra-size', methods=['POST'])
def convert_bra_size():
    try:
        data = request.get_json()
        underbust = float(data.get('underbust', 0))
        bust = float(data.get('bust', 0))
        region = data.get('region', 'US')

        if underbust <= 0 or bust <= 0:
            return jsonify({'error': 'Invalid measurement values'}), 400

        bra_chart = {
            "US": {"band": list(range(28, 62, 2)), "cups": "AA,A,B,C,D,DD,E,F,FF,G,GG,H,HH,J,JJ,K".split(",")},
            "CA": {"band": list(range(28, 62, 2)), "cups": "AA,A,B,C,D,DD,E,F,FF,G,GG,H,HH,J,JJ,K".split(",")},
            "AU": {"band": list(range(6, 40, 2)), "cups": "AA,A,B,C,D,DD,E,F,FF,G,GG,H,HH,J,JJ,K".split(",")},
            "NZ": {"band": list(range(6, 40, 2)), "cups": "AA,A,B,C,D,DD,E,F,FF,G,GG,H,HH,J,JJ,K".split(",")},
        }

        if region not in bra_chart:
            return jsonify({'error': 'Invalid region'}), 400

        bands = bra_chart[region]['band']
        cups = bra_chart[region]['cups']

        closest_band = min(bands, key=lambda x: abs(x - underbust))
        cup_index = max(0, min(int(bust - underbust), len(cups) - 1))
        cup = cups[cup_index]

        return jsonify({'convertedSize': f"{closest_band}{cup}"})

    except Exception as e:
        return jsonify({'error': str(e)}), 500
