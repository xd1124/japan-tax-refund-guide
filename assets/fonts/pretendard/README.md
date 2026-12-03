# Pretendard 웹폰트

- 원본: [orioncactus/pretendard v1.3.9](https://github.com/orioncactus/pretendard/tree/v1.3.9)
- 파일 경로: `packages/pretendard/dist/web/static/woff2-subset/`
- Regular(400), SemiBold(600), Bold(700)의 공식 한글 subset WOFF2를 수정 없이 자체 제공한다. 합계 806,632 bytes이며 일반 본문·버튼·제목에 필요한 세 굵기만 포함한다.
- 라이선스: [SIL Open Font License 1.1](LICENSE.txt). 배포 시 원문과 저작권 고지를 함께 유지한다.
- `assets/css/design-system.css`에서 상대 경로로 로드하며 `font-display: swap`을 적용한다. CDN 요청 없이 GitHub Pages 하위 경로에서도 동작한다.
- 실패 시 Apple 시스템 글꼴, Apple SD Gothic Neo, Malgun Gothic, sans-serif 순으로 대체한다. 실제 사용 순서는 CSS의 `--font-sans`를 따른다.

| 파일 | SHA-256 |
| --- | --- |
| Pretendard-Regular.subset.woff2 | `01dd73155fdfab7ce9b25224523e85a96927e21aef97f21957d41f1bfa7e3878` |
| Pretendard-SemiBold.subset.woff2 | `4247dc5e260b92640c2cbd0e75091154647b71e1d5884116655e2903468c54cc` |
| Pretendard-Bold.subset.woff2 | `78eb71c33101ee7d4f8d1b777d193a12d00f8a296e712a8c417cf27abe946397` |
