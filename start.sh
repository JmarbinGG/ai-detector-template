#!/usr/bin/env bash
set -e

ROOT="$(cd "$(dirname "$0")" && pwd)"

# ── Backend ──────────────────────────────────────────────────────────────────
echo ">>> Starting Flask backend..."
cd "$ROOT/backend"

if [ ! -f .env ]; then
  cp .env.example .env
  echo "  Created backend/.env from .env.example — fill in your tokens!"
fi

if [ ! -d venv ]; then
  echo "  Creating Python venv..."
  python3 -m venv venv
fi

source venv/bin/activate
pip install -q -r requirements.txt
python app.py &
BACKEND_PID=$!
echo "  Backend PID: $BACKEND_PID"

# ── Frontend ─────────────────────────────────────────────────────────────────
echo ">>> Starting Next.js frontend..."
cd "$ROOT/frontend"

if [ ! -f .env.local ]; then
  cp .env.local.example .env.local
  echo "  Created frontend/.env.local from .env.local.example"
fi

if [ ! -d node_modules ]; then
  echo "  Installing npm deps..."
  npm install
fi

npm run dev &
FRONTEND_PID=$!
echo "  Frontend PID: $FRONTEND_PID"

# ── ngrok ────────────────────────────────────────────────────────────────────
echo ">>> Starting ngrok tunnels..."
cd "$ROOT"
ngrok start --all --config tunnel/ngrok.yml &
NGROK_PID=$!
echo "  ngrok PID: $NGROK_PID"

echo ""
echo "===================================================================="
echo "  Backend  → http://localhost:5001"
echo "  Frontend → http://localhost:3000"
echo "  ngrok UI → http://localhost:4040"
echo ""
echo "  Check http://localhost:4040 for public ngrok URLs."
echo "  Copy the backend URL into frontend/.env.local as NEXT_PUBLIC_BACKEND_URL"
echo "===================================================================="

# Wait for all background jobs; Ctrl+C kills them all
trap "kill $BACKEND_PID $FRONTEND_PID $NGROK_PID 2>/dev/null" EXIT
wait
