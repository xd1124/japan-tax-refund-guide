# V8 전용 모바일 미리보기 배포·진단 기록

상태: **별도 GitHub Pages 배포 성공. Cloud의 외부 도메인 제한으로 공개 화면 직접 검증 및 실제 스마트폰 검토는 남아 있음.**

## 선택한 방식

같은 GitHub 계정에 `xd1124/japan-tax-refund-guide-v8-preview` 공개 저장소를 만들고, 그 저장소의 GitHub Pages만 GitHub Actions로 배포한다. 원본 `feat/v8-redesign`을 읽어 검증한 정적 파일만 게시한다. 별도 서비스 가입·서버·유료 실행기·커스텀 도메인은 필요하지 않다.

| 구분 | 설정 |
| --- | --- |
| 기존 V7 운영 | `https://xd1124.github.io/japan-tax-refund-guide/` |
| 원본 Pages 확인값 | `build_type: legacy`, `source.branch: main`, `source.path: /`, HTTPS 적용 |
| 원본 main 확인값 | `74730468d101b0576fe65726659afe1c6ee9d4eb` |
| V8 소스 | 원본 저장소 `feat/v8-redesign` |
| 별도 게시 저장소 | `xd1124/japan-tax-refund-guide-v8-preview` — 생성·Push 확인 |
| 배포 주소 | `https://xd1124.github.io/japan-tax-refund-guide-v8-preview/` — GitHub 게시 성공, Cloud에서 공개 응답 직접 검사는 제한됨 |

GitHub 연결의 새 저장소 생성 API가 `403 Resource not accessible by integration`으로 거절되어 사용자가 공개 저장소와 초기 README를 만들었다. 이후 원격 확인과 배포 설정 Push는 성공했다. 게시 저장소 커밋은 `0813f5e3f13f392cbe749080849e05d7d717098b`다. 기존 README 제목·초기 커밋을 보존했다.

새 저장소의 Pages 활성화 API도 같은 403으로 거절됐다. 이후 사용자가 [새 저장소 Pages 설정](https://github.com/xd1124/japan-tax-refund-guide-v8-preview/settings/pages)에서 **Build and deployment → Source → GitHub Actions**를 선택했다. API로 `build_type: workflow`와 HTTPS 적용을 확인했고 원본 운영 Pages 설정은 유지했다.

첫 Actions 실행 `47132039019`에서 빌드는 성공했지만 `configure-pages` 단계가 실패했다. 사용자 설정 후 [재실행 47133074932](https://github.com/xd1124/japan-tax-refund-guide-v8-preview/actions/runs/47133074932)는 **테스트·캐시 검사·빌드·업로드·Pages 게시 모두 성공**했다. GitHub 배포 ID는 `8259742282`, 게시 설정 커밋은 `0813f5e`다. 실행 당시 원본 개발 브랜치는 `9899dd3`였으며 공개 메타데이터를 직접 읽어 소스 SHA를 대조하는 검사는 아직 하지 못했다.

### 403·409·503의 구분

- GitHub의 `Resource not accessible by integration` 403: `GET /user/installations`에서 `chatgpt-codex-connector`의 설치 권한을 확인했다. 저장소 범위는 `all`, 설치 중지 상태는 없으며 `contents`, `actions`, `workflows` 쓰기는 허용되지만 `administration`, `pages` 권한은 목록에 없다. 계정 자체의 저장소 관리자 권한과 연동 앱의 허용 범위는 다르다. 사용자가 실행 승인 알림을 놓친 사례로 볼 근거가 없으며 GitHub 연동 권한 제한에 해당한다. 별도 사용자 승인 요청이나 자동 승인 거절 응답으로 발생한 오류가 아니다.
- 이전 `409 environment_offline: Environment is not connected`: 당시 오류 메시지가 Cloud 연결 단절을 명시한다. GitHub 저장소 생성·Pages 권한과는 다른 계층의 오류다.
- 이전 미리보기 503: Cloud 프록시가 앱에 정상 연결하지 못한 현상으로 볼 수 있으나, 당시 서버·프록시 기록이 없어 정확한 원인을 확정하지 않는다. 포트 등록만이 원인이었다고 단정하지 않는다.
- 현재 Cloud: 동일 환경에서 `running`, `connected`, `observations_current: true`, `failure: null`을 확인했다. 3000의 원본 앱과 8765의 미리보기 빌드는 내부 HTTP 200이다. 미커밋 구현 소실이나 Cloud 초기화는 발생하지 않았다.
- 현재 외부 주소 검사: `xd1124.github.io` 및 Cloud 미리보기 프록시 주소에 대한 셸 요청은 `Tunnel connection failed: 403 Forbidden`으로 차단된다. Cloud의 제한된 외부 도메인 정책에 따른 별도 403이며, 공개 사이트가 GitHub API의 권한 오류를 반환했다는 뜻이 아니다. 따라서 사용자 기기에서의 HTTP 응답·렌더링은 아직 확인하지 못했다. 네트워크 제한을 우회하거나 환경 설정을 변경하지 않았다.

## 처음 적용하는 순서 (1~5 완료, 공개 화면 검증은 별도)

1. 사용자가 기존 GitHub 계정 `xd1124`에서 **Public** 저장소 `japan-tax-refund-guide-v8-preview`를 만든다. README 초기화와 함께 완료했다. 별도 외부 서비스 가입은 필요 없다.
2. Codex 연결의 새 저장소 Push 성공을 확인했다. 이후 접근 권한이 바뀌면 확인하고, 거절된 Push를 반복하지 않는다.
3. 원본 개발 브랜치의 이 준비 작업이 원격에 반영돼 있는지 확인한다. 새 게시 저장소의 기본 브랜치는 `main`으로 둔다. **여기서 main은 새 게시 저장소의 설정 브랜치이며 원본 운영 main이 아니다.**
4. 새 저장소 **Settings → Pages → Build and deployment → Source**만 **GitHub Actions**로 설정한다. 비어 있는 저장소라면 먼저 이 폴더의 `publisher-README.md`를 새 저장소 README로 커밋한다. 원본 저장소의 Pages·Actions·웹훅·시크릿은 변경하지 않는다.
5. 이 폴더의 `deploy.yml`을 새 게시 저장소의 `.github/workflows/deploy.yml`로 복사해 커밋·Push했다. [첫 실행](https://github.com/xd1124/japan-tax-refund-guide-v8-preview/actions/runs/47132039019)이 등록됐다. Pages 설정 완료 후 필요 시 재실행한다. 이 문서 폴더의 YAML은 원본 저장소에서는 실행되지 않는다.
6. 새 저장소 Actions에서 배포 성공과 실제 URL을 확인한다. 공개 주소에서 HTML/CSS/JS/이미지/폰트, 메뉴·계산·실제 환율 조회·검색·저장을 검증한 후에만 사용 가능한 모바일 주소로 안내한다.

추가 시크릿은 필요하지 않다. 공개 원본을 읽기 전용으로 체크아웃하며 게시 저장소의 기본 `GITHUB_TOKEN`을 사용한다. Pages 배포 작업만 `pages: write`, `id-token: write`를 받는다.

## 이후 갱신

- 원본 `feat/v8-redesign`에 Push하면 별도 게시 워크플로가 매시간 17분·47분에 새 SHA를 확인한다. 미리보기의 `preview-build.json`과 같으면 빌드·배포를 생략한다.
- GitHub 예약 실행은 지연될 수 있어 즉시 반영을 보장하지 않는다. 바로 반영하려면 새 저장소 Actions → **Update V8 preview** → **Run workflow**를 실행하거나 다음 명령을 사용한다.

```sh
gh workflow run deploy.yml --repo xd1124/japan-tax-refund-guide-v8-preview
```

- 공개 저장소에서 60일간 활동이 없으면 예약 워크플로가 비활성화될 수 있다. 필요 시 다시 활성화한다. 이미 게시된 정적 사이트는 Cloud 실행 환경을 종료해도 유지된다.
- 원본 브랜치 내용이 바뀌면 전체 테스트·캐시 검사 후 새 정적 파일을 배포한다. 적용할 모든 후속 화면은 기존 사용자 승인 절차를 따른다.
- 공개 저장소의 GitHub Pages와 표준 Linux Actions 실행은 무료 사용 범위다. 유료 실행기와 유료 옵션을 사용하지 않는다. 약 2MB의 Pages 아티팩트는 1일만 보관한다. 계정 전체의 다른 아티팩트 사용량·별도 과금 설정까지 확인한 것은 아니다.

## 생성물과 기존 V7의 분리

```sh
npm ci
npm test
npm run cache:check
npm run build:preview
```

출력은 Git에서 제외한 `dist/v8-preview/`다. `V8_SOURCE_SHA`가 있으면 해당 SHA를, 없으면 현재 커밋 SHA를 메타데이터에 기록한다. 배포 워크플로는 깨끗한 원격 체크아웃에서 실행한다. 로컬 미커밋 변경을 포함해 빌드했다면 SHA만으로 그 내용을 식별할 수 없으므로 배포 근거로 쓰지 않는다.

- 앱의 `index.html`, `assets/`, `data/`만 복사한다. 개발 문서·테스트·여행 전 미승인 시안·설정 파일은 게시하지 않는다. Pretendard 3개 WOFF2 및 SIL OFL 라이선스도 포함한다.
- **생성물에만** 작은 `V8 Preview · 검토용` 표시, V7 운영 링크, 검색 제외 메타 정보를 넣는다. 기존 소스의 메인·메뉴 디자인과 데이터를 수정하지 않는다. 검색 제외는 미완성 미리보기 노출 방지 목적이며 V9 SEO 작업을 시작한 것이 아니다. 공개 사이트이므로 접근 제한 기능은 아니다.
- GitHub 프로젝트 사이트는 URL 경로가 달라도 같은 `xd1124.github.io` origin의 localStorage를 공유한다. 따라서 **생성물의 저장 어댑터에만 `v8-preview:` 접두사**를 붙인다. V7 체크리스트·환율 등의 기존 저장값을 읽거나 지우지 않으며, 미리보기 값은 이후 갱신에도 유지된다. 저장 어댑터 구조가 달라지면 빌드를 실패시켜 분리를 재검토한다.
- 생성물에 기존 캐시 버전 생성·검사를 별도로 실행한다. 원본 앱의 캐시 `1abee918306a`는 유지하며 미리보기 자산은 별도 내용 기반 버전을 사용한다.
- `preview-build.json`의 SHA·빌드 시각은 배포 추적용이다. 사용자에게 보여 주는 실제 정보 확인일을 대신하지 않는다.

## 검증 결과와 남은 확인

- 전체 자동 테스트 **54개 통과**: 기존 52개 + 정적 패키징·원본 보존 및 V7 저장 상태 분리 2개. 캐시·JS 구문·공백 검사 통과.
- GitHub Pages와 같은 저장소 하위 경로에서 Chromium 320·360·390·430·1440px 확인. 가로 넘침 없이 메인·메뉴·Preview 표시가 보인다. 실제 스마트폰 검토와는 구분한다.
- 메뉴 이동, 상황별 하위 안내, 매장 검색, 수동 환율 계산(11,000엔·수수료 100엔·100엔당 950원 → 900엔·8,550원), 체크 저장·재로드·초기화, 초보 가이드·업데이트 열기, 기존 이미지·Pretendard 3종 로딩을 확인했다.
- 실제 환율 API는 Cloud Python 요청에서 HTTP 200을 확인했으나, Chromium은 `net::ERR_CERT_AUTHORITY_INVALID`로 조회하지 못했다. 자동 환율의 성공·실패 로직은 회귀 테스트로 검증했고, **공개 배포 후 정상 브라우저에서 실제 조회를 다시 확인해야 한다.** 인증서 검증을 끄는 변경을 앱이나 배포 설정에 넣지 않았다.
- 이번 로컬 서버에서도 기존 `favicon.ico` 404가 관찰됐다. 앱 자산 로딩과 무관하며 이 작업에서 앱 아이콘을 새로 추가하지 않았다.
- 새 저장소 생성·원격 커밋·사용자 Pages 설정 및 Actions의 전체 배포 성공을 확인했다. 공개 HTTPS 응답·리소스·실제 스마트폰 접속 검증은 Cloud 도메인 제한 때문에 남아 있다. GitHub 배포 성공과 실제 사용자 브라우저 검증을 구분한다.

## 근거

GitHub 공식 문서의 원본을 `github/docs` 공개 저장소 API로 확인했다. 과금 조건은 서비스 변경 시 다시 확인한다.

- [공개 저장소 GitHub Pages 제공 범위](https://github.com/github/docs/blob/main/data/reusables/gated-features/pages.md)
- [저장소별 프로젝트 사이트와 URL](https://github.com/github/docs/blob/main/content/pages/getting-started-with-github-pages/what-is-github-pages.md)
- [Actions 무료 실행과 과금 범위](https://github.com/github/docs/blob/main/content/billing/concepts/product-billing/github-actions.md)
