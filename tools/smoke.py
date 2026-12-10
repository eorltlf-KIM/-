#!/usr/bin/env python3
"""어둠의 사냥꾼 자동 점검 — 사용법: python3 tools/smoke.py [html 경로]
PC·모바일에서 주요 흐름을 돌려 보고, 페이지 오류와 실패 항목을 출력한다. 실패가 있으면 종료 코드 1."""
import sys, json
from playwright.sync_api import sync_playwright
HTML = sys.argv[1] if len(sys.argv) > 1 else '/mnt/user-data/outputs/arpg.html'
RES = []
def ok(name, cond, info=''):
    RES.append((name, bool(cond), info)); print(('  OK  ' if cond else '  FAIL') + ' ' + name + (' — ' + str(info) if info and not cond else ''))

def fresh(pg, extra=''):
    pg.goto('file://' + HTML); pg.wait_for_timeout(700)
    pg.evaluate("()=>{localStorage.clear();sessionStorage.clear();localStorage.setItem('arpg_tour','1');localStorage.setItem('arpg_seen','1')}")
    pg.reload(); pg.wait_for_timeout(2200)
    pg.evaluate("()=>{try{closeWelcome()}catch(e){};document.querySelectorAll('.ncard').forEach(e=>e.remove())}")

def until(pg, js, ms=8000, step=200):
    t = 0
    while t < ms:
        if pg.evaluate(js): return True
        pg.wait_for_timeout(step); t += step
    return False

def run_pc(b):
    print('[PC 1280x800]')
    pg = b.new_page(viewport={'width': 1280, 'height': 800}); er = []; pg.on('pageerror', lambda e: er.append(str(e)))
    fresh(pg)
    ok('마을 로딩', pg.evaluate("P.zone=='town'"))
    ok('최신 UI 적용(메뉴 모듈)', pg.evaluate("getComputedStyle(document.getElementById('hq')).display=='none'"))
    ok('미니맵이 정보 바와 안 겹침', pg.evaluate("document.getElementById('mm').getBoundingClientRect().top>=document.getElementById('top').getBoundingClientRect().bottom"))
    # 오프닝
    pg.evaluate("()=>{localStorage.removeItem('arpg_tour');startTour()}"); pg.wait_for_timeout(1500)
    ok('오프닝 시작', pg.evaluate("!!document.getElementById('tour')"))
    pg.keyboard.press('Escape'); pg.wait_for_timeout(1600)
    ok('오프닝 건너뛰기', pg.evaluate("!document.getElementById('tour')&&!window.__hidePl"))
    # 창 열기
    for w in ['inv', 'tree', 'pet']:
        pg.evaluate(f"tog('{w}')"); pg.wait_for_timeout(250)
        ok(f'창 열기: {w}', pg.evaluate(f"!document.getElementById('{w}').classList.contains('hid')"))
        pg.evaluate(f"tog('{w}')")
    # 사냥 + 스킬
    pg.evaluate("()=>{noSave=true;P.lvl=30;P.sk.m2=1;P.sk.m5=2;P.sk.m9=2;P.hk=[8,null,null];recalc();buildBar();goField(1)}"); pg.wait_for_timeout(1500)
    ok('사냥터 진입·몬스터 생성', pg.evaluate("P.zone=='field'&&mon.length>3"), pg.evaluate("mon.length"))
    k0 = pg.evaluate("P.kills||0")
    pg.evaluate("()=>{P.inv_t=999;mon.slice(0,5).forEach(m=>{m.x=P.x+40;m.y=P.y+20;m.hp=1});}")
    pg.mouse.move(700, 420); pg.evaluate("()=>{P.mp=999;useSkill(5)}"); pg.wait_for_timeout(1800)
    ok('스킬로 몬스터 처치', pg.evaluate("P.kills||0") > k0, pg.evaluate("P.kills"))
    pg.evaluate("()=>{P.mp=999;hkUse(0)}"); pg.wait_for_timeout(1200)
    ok('돌골렘 소환', pg.evaluate("!!window.GOLEM"))
    pg.evaluate("goTown()"); pg.wait_for_timeout(800)
    ok('돌골렘 마을 유지', pg.evaluate("!!window.GOLEM"))
    # 저장/불러오기
    pg.evaluate("()=>{noSave=false;P.gold=12345;P.lvl=31;saveGame()}"); pg.reload(); pg.wait_for_timeout(2200)
    ok('저장 후 불러오기', pg.evaluate("P.gold==12345&&P.lvl==31"), pg.evaluate("[P.gold,P.lvl]"))
    ok('불러온 뒤 UI 정상', pg.evaluate("getComputedStyle(document.getElementById('hq')).display=='none'"))
    # 탑
    pg.evaluate("()=>{noSave=true;P.lvl=65;P.gold=1e6;recalc();var n=NPCS.find(q=>q.id=='rift');P.x=n.x+60;P.y=n.y+60;openNpc(n)}"); pg.wait_for_timeout(500)
    ok('탑 창 열기', pg.evaluate("!!curNpc&&curNpc.id=='rift'&&!!document.querySelector('#npc .fsum')"))
    # 엔딩 흐름
    pg.evaluate("()=>{closeNpc();P.lvl=90;P.tomb=P.tomb||{};P.tomb.lamp=6;P.tomb.sun=0;window.SUNUP=false;recalc();P.hp=S.hp;finalGo()}"); pg.wait_for_timeout(2500)
    ok('태양의 옥좌 입장', pg.evaluate("P.zone=='field'&&P.map==14"))
    ok('일식의 군주 등장', until(pg, "!!mon.find(m=>m.boss&&!m.dead&&m.name=='일식의 군주')", 4000))
    pg.evaluate("()=>{P.inv_t=1e9;window.__B=mon.find(m=>m.boss&&m.name=='일식의 군주');__B.hp=__B.mh*.6}"); pg.wait_for_timeout(2200)
    hp2 = pg.evaluate("__B.hp")
    pg.evaluate("()=>{var p=null;dmg(__B,50,0)}"); pg.wait_for_timeout(300)
    ok('2페이즈(등불 밖 피해 감소)', pg.evaluate(f"__B.hp>{hp2}-__B.mh*.02"), [hp2, pg.evaluate("__B.hp")])
    pg.evaluate("()=>{__B.hp=__B.mh*.3}"); pg.wait_for_timeout(2200)
    ok('3페이즈(광폭)', pg.evaluate("!!__B.rage"))
    pg.evaluate("()=>{__B.hp=1;dmg(__B,999,0)}")
    ok('보스 처치', until(pg, "__B.dead||__B.hp<=0", 3000))
    ok('엔딩 연출', until(pg, "!!document.getElementById('fend')", 6000))
    ok('엔딩 보상(태양·신화)', pg.evaluate("P.tomb.sun==1&&window.SUNUP&&P.inv.some(i=>i&&i.rar==4)"))
    pg.evaluate("finalHome()"); pg.wait_for_timeout(1200)
    ok('엔딩 후 마을 복귀', pg.evaluate("P.zone=='town'&&!document.getElementById('fend')"))
    ok('PC 페이지 오류 없음', not er, er[:3])
    pg.close()

def run_mob(b):
    print('[모바일 412x860]')
    pg = b.new_page(viewport={'width': 412, 'height': 860}, is_mobile=True, has_touch=True); er = []; pg.on('pageerror', lambda e: er.append(str(e)))
    fresh(pg)
    ok('모바일 마을 로딩', pg.evaluate("P.zone=='town'&&document.body.classList.contains('mob')"))
    for w in ['inv', 'tree']:
        pg.evaluate(f"tog('{w}')"); pg.wait_for_timeout(300)
        r = pg.evaluate(f"(()=>{{var b=document.getElementById('{w}').getBoundingClientRect();return [b.width,innerWidth]}})()")
        ok(f'모바일 창 전체화면: {w}', r[0] >= r[1] - 2, r); pg.evaluate(f"tog('{w}')")
    pg.evaluate("()=>{noSave=true;P.lvl=20;P.sk.m9=1;P.hk=[8,null,null];buildBar();goField(0)}"); pg.wait_for_timeout(1500)
    pg.evaluate("()=>{P.mp=999;hkUse(0)}"); pg.wait_for_timeout(1000)
    ok('모바일 사냥·골렘', pg.evaluate("P.zone=='field'&&!!window.GOLEM"))
    ok('모바일 페이지 오류 없음', not er, er[:3])
    pg.close()

with sync_playwright() as p:
    b = p.chromium.launch()
    run_pc(b); run_mob(b)
fails = [r for r in RES if not r[1]]
print(f'\n결과: {len(RES)-len(fails)}/{len(RES)} 통과')
sys.exit(1 if fails else 0)
