from flask import Blueprint, request, jsonify
from models.hf_model import run_inference

ai_bp = Blueprint("ai", __name__, url_prefix="/api/ai")


@ai_bp.route("/predict", methods=["POST"])
def predict():
    """
    POST /api/ai/predict
    Body: { "input": "some text" }  OR  { "inputs": ["text1", "text2"] }
    Returns: { "results": [...pipeline output...] }
    """
    body = request.get_json(silent=True)
    if not body:
        return jsonify({"error": "JSON body required"}), 400

    if "inputs" in body:
        inputs = body["inputs"]
    elif "input" in body:
        inputs = body["input"]
    else:
        return jsonify({"error": "Provide 'input' (str) or 'inputs' (list)"}), 400

    try:
        results = run_inference(inputs)
        return jsonify({"results": results})
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@ai_bp.route("/health", methods=["GET"])
def health():
    """GET /api/ai/health — confirms model is loaded."""
    from models.hf_model import _pipe
    loaded = _pipe is not None
    return jsonify({"model_loaded": loaded})
