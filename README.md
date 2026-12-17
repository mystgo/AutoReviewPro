# AutoReviewPro · 리뷰 도우미

직접 찍은 사진과 짧은 메모로 구매 리뷰 초안을 만드는 채팅형 도우미입니다.

## 구성

| 경로 | 내용 |
|---|---|
| `index.html`, `manifest.webmanifest`, `sw.js`, `icons/` | 휴대폰에 앱으로 설치하는 **런처 앱**(PWA). 설치한 아이콘을 누르면 claude.ai의 리뷰 도우미로 바로 이동합니다. |
| `artifact/index.html` | 리뷰 도우미 본체 소스(백업). claude.ai 아티팩트 안에서만 AI 기능이 동작합니다. |

리뷰 도우미 본체: https://claude.ai/artifact/BpcwSeepWVVoX1AXg2s5fr

## 런처 앱 배포 (GitHub Pages)

1. 저장소 **Settings → Pages**에서 Source를 **Deploy from a branch**, Branch를 **main / (root)** 로 저장합니다.
2. 몇 분 뒤 `https://mystgo.github.io/AutoReviewPro/` 에서 열립니다.
3. 휴대폰 크롬에서 그 주소를 열고 **앱으로 설치하기**(또는 ⋮ → 앱 설치)를 누릅니다.

GitHub Pages는 무료 요금제에서 **공개 저장소**만 지원합니다. 비공개로 두려면 GitHub Pro가 필요합니다.

## 원칙

- AI는 구매자가 적은 메모와 직접 찍은 사진에 있는 내용만 리뷰로 다듬습니다.
- 리뷰 등록은 사용자가 직접 확인하고 합니다.
- 이전에 쓴 사진을 다시 올리면 중복 사진이라고 알려 줍니다.
