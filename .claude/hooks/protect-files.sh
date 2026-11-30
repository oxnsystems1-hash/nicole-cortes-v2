#!/bin/bash
# PreToolUse: bloqueia edição de arquivos sensíveis. Exit 2 bloqueia.
FILE=$(jq -r '.tool_input.file_path // empty')
for P in "/.env" "package-lock.json" "/.git/" "/private/" "/secrets/"; do
  if [[ "$FILE" == *"$P"* ]]; then
    echo "Bloqueado: $FILE é um arquivo protegido ($P)." >&2
    exit 2
  fi
done
exit 0
