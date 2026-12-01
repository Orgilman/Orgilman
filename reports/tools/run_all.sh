#!/usr/bin/env bash
# Тооцоолуурыг үүсгэж, дахин тооцоолж, аргачлалын жишээг бөглөнө.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
REPORTS="$(dirname "$HERE")"
RECALC="${RECALC:-/root/.claude/skills/synced/ab296eb7-4126-42fd-a9e3-7bd118c94276_9010b1d1-626f-4525-abf4-44a57e07fcd0/xlsx/scripts/recalc.py}"
SCR="${SCR:-$(mktemp -d)}"
XLSX="$REPORTS/Эмнэлгийн ажилтны урамшууллын тооцоолуур.xlsx"
python3 "$HERE/build_calculator.py" "$XLSX"
python3 "$RECALC" "$XLSX" 180
python3 "$HERE/fill_methodology.py" "$XLSX" "$HERE/methodology_template.md" "$REPORTS/Туркийн загварын аргачлал.md" "$RECALC" "$SCR"
