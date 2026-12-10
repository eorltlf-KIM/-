#!/usr/bin/env python3
"""src/manifest.json 순서대로 파일을 이어 붙여 게임 HTML 하나를 만든다."""
import json, os, sys
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
def assemble(src=os.path.join(ROOT, 'src')):
    man = json.load(open(os.path.join(src, 'manifest.json'), encoding='utf-8'))
    return ''.join(pre + open(os.path.join(src, f), encoding='utf-8', newline='').read() + post for pre, f, post in man)
if __name__ == '__main__':
    out = sys.argv[1] if len(sys.argv) > 1 else '/mnt/user-data/outputs/arpg.html'
    open(out, 'w', encoding='utf-8', newline='').write(assemble()); print('wrote', out)
