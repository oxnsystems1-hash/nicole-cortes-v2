#!/bin/bash
# PreToolUse (Bash): bloqueia git commit com .env/private no stage ou segredo no diff.
CMD=$(jq -r '.tool_input.command // empty')
if [[ "$CMD" == *"git commit"* ]]; then
  cd "$CLAUDE_PROJECT_DIR" || exit 0
  if git diff --cached --name-only | grep -Eq '(^|/)\.env|^private/|^assets-originais/'; then
    echo "Bloqueado: .env, private/ ou assets-originais/ no stage." >&2; exit 2
  fi
  if git diff --cached | grep -Eq '(sk-[A-Za-z0-9]{20,}|ghp_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|BEGIN (RSA|OPENSSH|EC) PRIVATE KEY)'; then
    echo "Bloqueado: possível segredo no diff. Remova antes de commitar." >&2; exit 2
  fi
fi
exit 0
