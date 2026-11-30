#!/bin/bash
# Converte o material em entrada/ para formatos web. Saída em assets-originais/ (JPG/MP4 normalizados, fora do git).
# Requer: ImageMagick (magick/convert) e ffmpeg. Uso: scripts/processar-midia.sh
set -euo pipefail
IN="${1:-entrada}"; OUT="${2:-assets-originais}"
mkdir -p "$OUT"
find "$IN" -type f | while read -r f; do
  rel="${f#"$IN"/}"; base="${rel%.*}"; ext="${f##*.}"; ext="${ext,,}"
  mkdir -p "$OUT/$(dirname "$rel")"
  case "$ext" in
    heic|cr2|jpg|jpeg|png|webp)
      convert "$f" -auto-orient -resize '2400x2400>' -quality 88 "$OUT/$base.jpg" ;;
    mov|mp4)
      ffmpeg -y -loglevel error -i "$f" -vf "scale='min(1280,iw)':-2" -c:v libx264 -crf 26 -an -movflags +faststart "$OUT/$base.mp4"
      ffmpeg -y -loglevel error -i "$f" -frames:v 1 "$OUT/$base-poster.jpg" ;;
    *) cp "$f" "$OUT/$rel" ;;
  esac
done
echo "Pronto: $OUT"
