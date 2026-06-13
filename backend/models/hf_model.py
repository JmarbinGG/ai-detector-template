import os
from transformers import pipeline
from huggingface_hub import login


_pipe = None


def load_model():
    """Load HuggingFace pipeline. Called once on startup."""
    global _pipe

    hf_token = os.getenv("HF_TOKEN")
    if hf_token:
        login(token=hf_token)

    model_id = os.getenv("HF_MODEL_ID", "distilbert-base-uncased-finetuned-sst-2-english")
    task = os.getenv("HF_TASK", "text-classification")

    print(f"Loading model: {model_id} for task: {task}")
    _pipe = pipeline(task, model=model_id)
    print("Model loaded.")
    return _pipe


def get_pipeline():
    """Return cached pipeline, loading if needed."""
    global _pipe
    if _pipe is None:
        load_model()
    return _pipe


def run_inference(inputs):
    """
    Run inference on inputs.

    Args:
        inputs: str or list[str] depending on task

    Returns:
        list of result dicts from the pipeline
    """
    pipe = get_pipeline()
    return pipe(inputs)
