#!/usr/bin/env bash
# dev-start.sh で起動した tmux セッションを停止する
set -euo pipefail

SESSION_NAME="security-navi-dev"

if ! tmux has-session -t "$SESSION_NAME" 2>/dev/null; then
  echo "セッション '$SESSION_NAME' は起動していません。"
  exit 0
fi

tmux kill-session -t "$SESSION_NAME"
echo "停止しました: tmux session '$SESSION_NAME'"
