#!/bin/bash
# PostToolUse: roda ESLint e tsc depois de editar código. Exit 2 devolve o erro ao Claude.
FILE=$(jq -r '.tool_input.file_path // empty')
case "$FILE" in
  *.ts|*.tsx|*.js|*.jsx|*.mjs)
    cd "$CLAUDE_PROJECT_DIR" || exit 0
    npx eslint --fix "$FILE" 1>&2 || { echo "ESLint encontrou erros em $FILE" >&2; exit 2; }
    npx tsc --noEmit 1>&2 || { echo "Erros de tipo após editar $FILE" >&2; exit 2; }
    ;;
esac
exit 0
