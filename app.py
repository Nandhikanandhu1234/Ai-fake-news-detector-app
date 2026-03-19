from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import numpy as np

app = Flask(__name__)
CORS(app)   # ✅ Allow React connection

# ✅ Load model
model = joblib.load("model.pkl")
vectorizer = joblib.load("vectorizer.pkl")


# ✅ Test route
@app.route("/")
def home():
    return "Backend is running"


# ✅ Prediction route
@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.get_json()
        text = data.get("text")

        # ❌ Check empty input
        if not text:
            return jsonify({"error": "No text provided"}), 400

        # 🔤 Transform text
        text_vec = vectorizer.transform([text])

        # 🤖 Prediction
        prediction = model.predict(text_vec)[0]
        prob = model.predict_proba(text_vec)[0]

        confidence = np.max(prob) * 100
        result = "Real" if prediction == 1 else "Fake"

        # 🧠 Explanation
        if result == "Real":
            reason = "This news matches patterns of verified sources."
        else:
            reason = "This news contains misleading or suspicious patterns."

        # ✅ Final response
        return jsonify({
            "prediction": result,
            "confidence": round(confidence, 2),
            "reason": reason
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500


# ✅ Run server
if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)