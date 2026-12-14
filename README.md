# 세상의 모든 지식

매일 쓰는 것들이 어떻게 동작하는지 그림(단면도)을 눌러 가며 배우는 정적 사이트입니다.
빌드 도구 없이 HTML/CSS/JS만 사용하고, 모든 링크는 상대 경로라서 GitHub Pages 하위 경로에서도 동작합니다.

```
index.html              홈 (분야별 주제 목록 + 검색)
assets/site.js          주제 목록(SITE) + 홈/분야 페이지 렌더러 + 주제 페이지 경로 바
assets/site.css         홈/분야 페이지 스타일
assets/explainer.js      장면(탭) × 모드(예: 난방/냉방) 단면도 공용 엔진 (furnace · fridge · engine 등 복합 주제용)
assets/explainer.css     위 엔진의 공용 스타일
assets/favicon.*         파비콘 (모든 페이지 <head>에 링크)
house/index.html        분야 페이지 (집)
house/toilet/index.html 주제 페이지 (변기 — 단독 실행 가능한 인터랙티브 설명서)
```

## 한국어 / English
오른쪽 위의 `한국어 | English` 버튼으로 전환합니다 (선택값은 브라우저에 저장, `?lang=en` 지원).
**모든 주제는 반드시 두 언어로 만듭니다.** 목록(`SITE`)의 `title/desc/tags`는 `{ko, en}` 형태, 주제 페이지는 `window.SK.lang` 과 `SK.onChange` 로 전환을 처리합니다 (기준: `house/toilet/index.html`의 `[I18N]` 블록).

## 새 주제 추가
1. `<분야>/<주제>/index.html` 만들기 (`engineering-explainer` 스킬로 생성).
2. 주제 페이지 `<body>` 안에 한 줄 추가:
   `<script src="../../assets/site.js" data-root="../../" data-page="topic" data-category="<분야>" data-topic="<주제>"></script>`
3. `assets/site.js` 의 `SITE.categories[...].topics` 에 항목 추가 — `title/desc/tags` 는 `{ko:'..', en:'..'}` (`status: 'soon'` 이면 "준비 중" 카드).

## 새 분야 추가
1. `assets/site.js` 의 `SITE.categories` 에 분야 추가.
2. `house/index.html` 을 `<분야>/index.html` 로 복사하고 `data-category` 만 바꾸기.

## 로컬 미리보기
`python -m http.server` 후 http://localhost:8000 (권장). 일부 브라우저는 `file://` 에서 상위 폴더 스크립트를 막을 수 있어요.

## GitHub Pages 배포
저장소 Settings → Pages → Branch: `main` / root 선택. `.nojekyll` 이 있어 그대로 배포됩니다.
