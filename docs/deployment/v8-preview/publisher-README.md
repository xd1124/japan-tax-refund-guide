# 일본 면세 가이드 V8 Preview

V8 모바일·PC 검토 전용 사이트입니다. 기존 V7 운영 저장소의 main 및 Pages 설정은 변경하지 않습니다.

- 원본: [xd1124/japan-tax-refund-guide · feat/v8-redesign](https://github.com/xd1124/japan-tax-refund-guide/tree/feat/v8-redesign)
- 예정 미리보기 주소: `https://xd1124.github.io/japan-tax-refund-guide-v8-preview/` — 첫 배포 성공 후 접속 확인 필요
- V7 운영: https://xd1124.github.io/japan-tax-refund-guide/
- 현재 배포 소스: 미리보기의 `preview-build.json`에서 원본 커밋 확인

## 갱신

원본 개발 브랜치를 읽기 전용으로 체크아웃해 전체 테스트·캐시 검사를 통과한 결과만 배포합니다. 새 원본 커밋이 있는지 매시간 17분·47분에 확인합니다. GitHub의 예약 작업은 지연될 수 있으며, 변경이 없으면 배포하지 않습니다.

바로 갱신하려면 Actions → **Update V8 preview** → **Run workflow**를 실행합니다.

```sh
gh workflow run deploy.yml --repo xd1124/japan-tax-refund-guide-v8-preview
```

공개 저장소의 예약 실행은 장기간 저장소 활동이 없으면 GitHub가 중지할 수 있습니다. 그 경우 Actions에서 다시 활성화하거나 수동 실행하세요. 이미 배포된 사이트는 Cloud 실행 환경과 무관하게 유지됩니다.

## 분리 범위

- 이 저장소의 Pages만 GitHub Actions로 배포합니다. 원본 저장소에 워크플로·웹훅·시크릿을 추가하지 않습니다.
- 공개 원본 코드, HTML/CSS/JS/이미지/Pretendard 라이선스·폰트를 정적 파일로 제공합니다. 검토 문서·실험용 여행 전 시안·테스트·개발 도구는 배포하지 않습니다.
- 빌드 결과에만 작은 V8 Preview 표시와 검색 제외 메타 정보를 추가합니다. 공통 앱 소스를 직접 수정하지 않습니다.
- 같은 github.io 도메인의 V7과 저장값이 섞이지 않도록 미리보기 체크리스트·환율·안내 선호 저장 키를 구분합니다.
- GitHub Pages와 공개 저장소의 표준 Linux Actions 실행을 사용하며 유료 실행기·커스텀 도메인은 사용하지 않습니다. 약 2MB의 Pages 아티팩트는 1일 보관합니다.
