#!/usr/bin/env bash
# Usage: scripts/verify/lighthouse.sh [baseUrl] [outDir] — Lighthouse (mobile, default throttling) on key pages.
BASE=${1:-http://localhost:3000}; OUT=${2:-lighthouse-reports}; mkdir -p "$OUT"
CHROME_PATH=${CHROME_PATH:-$(ls -d /opt/pw-browsers/chromium-*/chrome-linux64/chrome 2>/dev/null | head -1)}
export CHROME_PATH
for u in / /mobility /logistic /experience /come-lavoriamo /contatti /en /en/experience; do
  n=$(echo "$u" | tr / _)
  npx --yes lighthouse@12 "$BASE$u" --quiet --chrome-flags="--headless=new --no-sandbox" --output=json --output-path="$OUT/r$n.json" \
    --only-categories=performance,accessibility,best-practices,seo >/dev/null 2>&1
  node -e "const r=require(require('path').resolve('$OUT/r$n.json'));const c=r.categories;console.log('$u'.padEnd(18),Object.values(c).map(x=>x.id.slice(0,4)+':'+Math.round(x.score*100)).join(' '),'LCP',r.audits['largest-contentful-paint'].displayValue,'CLS',r.audits['cumulative-layout-shift'].displayValue,'TBT',r.audits['total-blocking-time'].displayValue)"
done
