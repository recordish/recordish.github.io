cd /tmp/claude-0/s/039921468173/scratchpad/us; NODE_PATH=npm/node_modules npm/node_modules/.bin/esbuild src/main.js --bundle --minify --format=iife --outfile=out.js --log-level=warning && python3 - <<'P'
import base64,os,re
skip={'dry_d.webp','dry_n.webp','dry_r.webp','clips.json','rifleb_diff.webp','rifleb_nor_gl.webp','rifleb_arm.webp'}
d={f:base64.b64encode(open('out/'+f,'rb').read()).decode() for f in sorted(os.listdir('out')) if f not in skip}
import json; h=open('src/page.html').read(); j=open('out.js').read().replace('</script','<\\/script')
open('omaha.html','w').write(h.replace('/*DATA*/','window.__A='+json.dumps(d)).replace('/*CODE*/',j)); print(round(os.path.getsize('omaha.html')/1e6,2),'MB')
P
