#!/usr/bin/env python3
"""한 번만 쓰는 도구: 하나로 된 arpg.html을 src/ 아래 기능별 파일로 나눈다.
나눈 결과는 tools/assemble.py로 합치면 원본과 바이트 단위로 똑같아진다."""
import re, os, json, sys, shutil
SRC = sys.argv[1] if len(sys.argv) > 1 else '/mnt/user-data/outputs/arpg.html'
OUT = sys.argv[2] if len(sys.argv) > 2 else os.path.join(os.path.dirname(__file__), '..', 'src')
s = open(SRC, encoding='utf-8').read()
if os.path.isdir(OUT): shutil.rmtree(OUT)
for d in ['html', 'css', 'js', 'js/core']: os.makedirs(os.path.join(OUT, d), exist_ok=True)

def slug(t, n=28):
    t = re.sub(r'[^0-9A-Za-z가-힣]+', '-', t).strip('-')
    return (t[:n].strip('-')) or 'part'

man = []; pos = 0; idx = 0
blk = re.compile(r'(<script>|<style[^>]*>)(.*?)(</script>|</style>)', re.S)
big = max(((m.start(), m.end()) for m in re.finditer(r'<script>.*?</script>', s, re.S)), key=lambda b: b[1] - b[0])
def put(path, text):
    open(os.path.join(OUT, path), 'w', encoding='utf-8', newline='').write(text)
for m in blk.finditer(s):
    if m.start() > pos:
        idx += 1; f = f'html/{idx:03d}.html'; put(f, s[pos:m.start()]); man.append(['', f, ''])
    op, body, cl = m.group(1), m.group(2), m.group(3); idx += 1
    if op.startswith('<style'):
        mid = re.search(r'id="([^"]+)"', op); f = f'css/{idx:03d}_{mid.group(1) if mid else "style"}.css'
        put(f, body); man.append([op, f, cl])
    elif (m.start(), m.end()) == big:
        cuts = [0] + [x.start() + 1 for x in re.finditer(r'\n/\* ?=+', body)] + [len(body)]
        for j in range(len(cuts) - 1):
            part = body[cuts[j]:cuts[j + 1]]
            h = re.match(r'/\* ?=+\s*(.*?)\s*=*\s*\*/', part)
            name = '000_기본-게임' if j == 0 else f'{j:03d}_' + slug(h.group(1) if h else 'part')
            f = f'js/core/{name}.js'; put(f, part)
            man.append([op if j == 0 else '', f, cl if j == len(cuts) - 2 else ''])
    else:
        h = re.match(r'\s*/\*\s*([A-Za-z0-9_]+)\s*:?\s*([^*\n]{0,40})', body)
        name = (h.group(1) + '_' + slug(h.group(2), 18)) if h else slug(body[:60], 20)
        f = f'js/{idx:03d}_{name}.js'; put(f, body); man.append([op, f, cl])
    pos = m.end()
if pos < len(s):
    idx += 1; f = f'html/{idx:03d}.html'; put(f, s[pos:]); man.append(['', f, ''])
json.dump(man, open(os.path.join(OUT, 'manifest.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print('parts', len(man))
