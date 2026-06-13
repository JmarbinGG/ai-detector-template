# MilpitasHacks Starter Template

Next.js frontend · Flask backend · HuggingFace AI · ngrok tunnels

---

## Stack

| Layer    | Tech                            |
|----------|---------------------------------|
| Frontend | Next.js 14, TypeScript, Tailwind |
| Backend  | Python Flask, flask-cors        |
| AI       | HuggingFace `transformers`, `pipeline` |
| Tunnel   | ngrok (both services)           |

---

## Quick Start

### 1. Prerequisites

- Node.js 18+
- Python 3.10+
- [ngrok](https://ngrok.com/download) installed and on PATH
- ngrok account (free tier works) → grab auth token at https://dashboard.ngrok.com

### 2. Tokens

**HuggingFace token** (needed for gated models; public models work without it):
- https://huggingface.co/settings/tokens

**ngrok auth token:**
- https://dashboard.ngrok.com/get-started/your-authtoken

### 3. Configure

```bash
# Backend env
cp backend/.env.example backend/.env
# Edit backend/.env — set HF_TOKEN, HF_MODEL_ID, NGROK_AUTH_TOKEN

# ngrok config
# Edit tunnel/ngrok.yml — set authtoken
```

### 4. Run everything

```bash
./start.sh
```

This starts:
- Flask on `http://localhost:5001`
- Next.js on `http://localhost:3000`
- ngrok tunneling both

Check **http://localhost:4040** for public ngrok URLs.

### 5. Wire up the backend URL

After ngrok starts, copy the backend tunnel URL and set it in `frontend/.env.local`:

```env
NEXT_PUBLIC_BACKEND_URL=https://abc123.ngrok-free.app
```

Then restart the frontend (`Ctrl+C` the frontend process, re-run `npm run dev` in `frontend/`).

---

## Changing the AI Model

Edit `backend/.env`:

```env
HF_MODEL_ID=facebook/bart-large-cnn   # summarization
HF_TASK=summarization
```

Common tasks and models:

| Task                  | `HF_TASK`              | Example model                              |
|-----------------------|------------------------|--------------------------------------------|
| Text classification   | `text-classification`  | `distilbert-base-uncased-finetuned-sst-2-english` |
| Text generation       | `text-generation`      | `gpt2`                                     |
| Summarization         | `summarization`        | `facebook/bart-large-cnn`                  |
| Question answering    | `question-answering`   | `deepset/roberta-base-squad2`              |
| Image classification  | `image-classification` | `google/vit-base-patch16-224`              |
| Translation           | `translation_en_to_fr` | `Helsinki-NLP/opus-mt-en-fr`               |

Any model on https://huggingface.co/models works — paste the model ID.

---

## API Reference

### `POST /api/ai/predict`

```json
// Single input
{ "input": "I love this hackathon!" }

// Batch
{ "inputs": ["text one", "text two"] }
```

Response:
```json
{ "results": [{ "label": "POSITIVE", "score": 0.999 }] }
```

### `GET /api/health`

```json
{ "status": "ok" }
```

### `GET /api/ai/health`

```json
{ "model_loaded": true }
```

---

## Project Structure

```
milpitashacks2/
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── page.tsx          # Main UI — edit this
│   │   │   └── layout.tsx
│   │   ├── lib/
│   │   │   └── api.ts            # Typed fetch helpers
│   │   └── components/           # Drop shared components here
│   ├── .env.local.example
│   └── package.json
│
├── backend/
│   ├── app.py                    # Flask entry point
│   ├── routes/
│   │   └── ai.py                 # /api/ai/* endpoints
│   ├── models/
│   │   └── hf_model.py           # HuggingFace pipeline wrapper
│   ├── .env.example
│   └── requirements.txt
│
├── tunnel/
│   └── ngrok.yml                 # ngrok tunnel config
│
└── start.sh                      # One-command launcher
```

---

## Adding New Backend Routes

1. Create `backend/routes/your_feature.py` with a Flask `Blueprint`
2. Register it in `backend/app.py`:

```python
from routes.your_feature import your_bp
app.register_blueprint(your_bp)
```

## Adding New Frontend Pages

Create `frontend/src/app/your-page/page.tsx` — Next.js App Router picks it up automatically at `/your-page`.

---

## Tips

- **Model too big / slow?** Use a smaller distilled model or run `torch` with `device="mps"` on Apple Silicon by passing `device=0` or `device="mps"` to `pipeline()` in `hf_model.py`.
- **ngrok session limit?** Free tier allows 1 simultaneous agent. Either tunnel only the backend (frontend stays local) or upgrade.
- **Hot reload:** Flask runs with `debug=True` in dev, Next.js hot-reloads by default. Edit and save — no restart needed.
