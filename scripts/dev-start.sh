#!/usr/bin/env bash
# tmuxセッション内で `npm run dev -- --host` をバックグラウンド起動する
set -euo pipefail

SESSION_NAME="security-navi-dev"
PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

if tmux has-session -t "$SESSION_NAME" 2>/dev/null; then
  echo "既に起動中です: tmux session '$SESSION_NAME'"
  echo "ログを見る: tmux attach -t $SESSION_NAME"
  exit 0
fi

tmux new-session -d -s "$SESSION_NAME" -c "$PROJECT_DIR" "npm run dev -- --host"
echo "起動しました: tmux session '$SESSION_NAME' (cwd: $PROJECT_DIR)"
echo "ログを見る:   tmux attach -t $SESSION_NAME  (デタッチは Ctrl-b d)"
echo "停止する:     scripts/dev-stop.sh"
