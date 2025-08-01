from flask import Flask, request, jsonify

app = Flask(__name__)

@app.route('/api/predict', methods=['POST'])
def predict():
    data = request.get_json()

    # Dummy prediction logic
    industry = "IT" if "Computer" in data.get("degree", "") else "Business"
    income = 50000 if industry == "IT" else 40000

    result = {
        "predicted_industry": industry,
        "expected_income": income
    }

    return jsonify(result)

if __name__ == '__main__':
    app.run(debug=True)
