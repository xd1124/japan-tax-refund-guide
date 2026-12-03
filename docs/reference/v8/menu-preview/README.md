# V8 햄버거 메뉴 구현 미리보기

2026-12-03 (Asia/Seoul), `feat/v8-redesign`의 메뉴 구현을 Cloud Chromium에서 캡처했다. **사용자 검토 대기 중인 구현 결과이며 승인 디자인 원본이 아니다.** 운영 HTML·CSS·JavaScript에서 사용하지 않는다. 기존 메인 디자인 승인은 DESIGN_SYSTEM.md와 V8_PLAN.md에 별도로 기록했다.

| 화면 | 캡처 | 확인할 부분 |
| --- | --- | --- |
| 모바일 390×844 | [mobile-390.png](mobile-390.png) | 상단 여백 73px, 세 분류·은은한 버튼, 내부 스크롤 |
| PC 1440×1000 | [desktop-1440.png](desktop-1440.png) | 상단 여백 81px, 폭 400px 패널, 하단 출처 경로 |
| 낮은 화면 390×500 | [short-500.png](short-500.png) | 상단 여백 8px, 고정 닫기·스크롤 |
| 가로 화면 844×390 | [landscape-390.png](landscape-390.png) | 상단 여백 0px의 높이 대응 |
| 320×568·글자 200% | [text-200.png](text-200.png) | 제목 줄바꿈·항목 확대·스크롤 접근 |

캡처는 메뉴 스크롤 최상단이다. 아래 항목과 공식 출처는 패널 내부를 스크롤하면 나타나며 각 항목까지 접근하는 조작 검사를 별도로 통과했다. 글자 확대는 루트 글꼴 200%로 확인했으며 실제 기기·브라우저별 확대와 같다고 간주하지 않는다.

전체 회귀 52개, JS/MJS 36개 문법, 캐시 `1abee918306a`, Chromium 8개 화면 조건과 키보드·배경 잠금·히스토리 검증은 PROJECT_CONTEXT.md를 참고한다. 실제 스마트폰·Safari·스크린리더·실제 여행자 테스트는 미실시다.

직접 조작은 `HOST=0.0.0.0 PORT=3000 npm run dev` 후 환경에 등록된 3000 HTTP Preview의 `/japan-tax-refund-guide/` 경로를 사용한다. 개발 서버 로컬 응답은 HTTP 200이며, Cloud 내부에서 외부 프록시 주소를 검사한 curl은 CONNECT 403으로 차단됐다. 이 PNG는 서버 연결 상태와 별개로 개발 브랜치에 보존한다.
