# 어둠의 사냥꾼

디아블로 스타일 액션 RPG (마법사). 브라우저에서 바로 플레이합니다.

## 폴더 구조

| 위치 | 내용 |
|---|---|
| `index.html` | 배포되는 게임 (빌드 결과물 — 직접 고치지 않기) |
| `src/manifest.json` | 조각 파일을 어떤 순서·어떤 태그로 합칠지 적은 목록 |
| `src/js/core/` | 본체 스크립트(하나의 `<script>`)를 기능별로 나눈 조각 — 순서대로 이어 붙여짐 |
| `src/js/` | 나중에 추가된 기능 모듈 (`번호_태그_설명.js`, 각각 별도 `<script>`) |
| `src/css/` | 스타일 |
| `src/html/` | HTML 뼈대 조각 |
| `src/login.js` | 로그인·클라우드 저장 (빌드 때 마지막 스크립트에 들어감) |
| `tools/assemble.py` | `src/`를 합쳐 게임 HTML 하나로 만듦 |
| `tools/build.py` | 조립 + 로그인 + 캐시 방지·버전 확인 → `index.html` |
| `tools/smoke.py` | 자동 점검 (PC·모바일, 사냥·스킬·저장·탑·엔딩까지) |
| `tools/split.py` | 처음 한 번 파일을 나눌 때 쓴 도구 (다시 쓸 일 없음) |

## 작업 순서

1. `src/` 안의 해당 기능 파일을 고친다. 새 기능은 `src/js/`에 파일을 만들고 `manifest.json`의 알맞은 자리에 `["<script>", "js/파일.js", "</script>"]`로 추가한다.
2. `python3 tools/build.py` — `index.html` 생성 (테스트용 사본: `/mnt/user-data/outputs/arpg.html`)
3. `python3 tools/smoke.py` — 실패 0개인지 확인
4. 커밋·푸시 → GitHub Pages 반영

## 주의

- `src/js/core/` 조각들은 합쳐서 **하나의 스크립트**가 된다. 조각 경계는 기능 구분일 뿐이라 함수·변수는 서로 공유된다.
- 순서가 중요하다: 뒤 모듈이 앞 모듈의 함수를 감싸서(`var _f=f; f=function(){...}`) 기능을 덧붙이는 구조가 많다.
- 설정의 🧪 테스트 메뉴(캐릭터 초기화, 최종 보스 바로 도전)는 출시 전에 `CHRESET`·`FTEST` 모듈을 manifest에서 빼면 사라진다.
