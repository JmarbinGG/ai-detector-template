import os
from flask import Flask, jsonify
from flask_cors import CORS
from dotenv import load_dotenv

load_dotenv()

from routes.ai import ai_bp

app = Flask(__name__)

# Allow all origins in dev; tighten in prod
CORS(app, resources={r"/api/*": {"origins": "*"}})

app.register_blueprint(ai_bp)


@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({"status": "ok"})


if __name__ == "__main__":
    # Eagerly load model on startup so first request isn't slow
    from models.hf_model import load_model
    load_model()

    port = int(os.getenv("FLASK_PORT", 5001))
    debug = os.getenv("FLASK_ENV", "development") == "development"
    app.run(host="0.0.0.0", port=port, debug=debug)
