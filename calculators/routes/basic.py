from flask import Blueprint, request, jsonify
import re

basic_blueprint = Blueprint('basic', __name__)

@basic_blueprint.route("/", methods=['GET'])
def basic_home():
    return "Basic Calculator API is running."

@basic_blueprint.route("/basic", methods=["POST"])
def calculate_basic():
    try:
        data = request.get_json()
        if not data or 'expression' not in data:
            return jsonify({"error": "Missing input data"}), 400

        expression = data["expression"]

        # Allow only digits, decimal, and basic math operators
        if not re.match(r"^[0-9+\-*/.() ]+$", expression):
            return jsonify({"error": "Invalid expression"}), 400

        # Safe eval
        result = eval(expression, {"__builtins__": None}, {})

        return jsonify({"result": result}), 200

    except Exception as e:
        return jsonify({"error": "Invalid operation"}), 400
