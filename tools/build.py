#!/usr/bin/env python3
"""배포용 빌드: src/ 를 조립하고 로그인 스크립트·캐시 방지·버전 확인을 넣어 index.html을 만든다.
사용법: python3 tools/build.py            → index.html (+ 테스트용 /mnt/user-data/outputs/arpg.html)"""
import os, sys, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from assemble import assemble, ROOT
TEST_OUT = '/mnt/user-data/outputs/arpg.html'
def build():
    s = assemble()
    try:
        os.makedirs(os.path.dirname(TEST_OUT), exist_ok=True)
        open(TEST_OUT, 'w', encoding='utf-8', newline='').write(s)
    except Exception:
        pass
    lj = open(os.path.join(ROOT, 'src', 'login.js'), encoding='utf-8').read()
    k = s.rindex('</script>'); w = s[:k] + lj + '\n' + s[k:]
    w = w.replace('<body>', '<body><div id="preb" style="position:fixed;inset:0;background:#05070f;z-index:9999"></div>', 1)
    BV = str(int(time.time()))
    vc = ('<meta http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate"><meta http-equiv="Pragma" content="no-cache"><meta http-equiv="Expires" content="0">'
          '<script>window.BUILDV="' + BV + '";(function(){try{var u=new URL(location.href);'
          'fetch(location.pathname+"?_="+Date.now(),{cache:"no-store"}).then(function(r){return r.text()}).then(function(t){var m=t.match(/window\\.BUILDV="(\\d+)"/);'
          'if(m&&m[1]!==window.BUILDV&&u.searchParams.get("v")!==m[1]){u.searchParams.set("v",m[1]);location.replace(u.toString())}}).catch(function(){})}catch(e){}})();</script>')
    w = w.replace('<meta charset="utf-8">', '<meta charset="utf-8">' + vc, 1) if '<meta charset="utf-8">' in w else w.replace('<head>', '<head>' + vc, 1)
    open(os.path.join(ROOT, 'index.html'), 'w', encoding='utf-8', newline='').write(w)
    print('built index.html BUILDV', BV)
if __name__ == '__main__':
    build()
