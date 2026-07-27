#!/usr/bin/env bash
# dev-start.sh で起動した tmux セッションの状態を確認する
set -euo pipefail

SESSION_NAME="security-navi-dev"

if tmux has-session -t "$SESSION_NAME" 2>/dev/null; then
  echo "起動中です: tmux session '$SESSION_NAME'"
  echo "ログを見る: tmux attach -t $SESSION_NAME  (デタッチは Ctrl-b d)"
else
  echo "停止しています。"
fi
