# 센트루체 앞 필지 34평 — 랜딩 페이지

용인시 처인구 둔전 일대, 센트루체 앞 필지에 새로 짓는 **34평형(5억 후반대)** 안내용 단독 랜딩 페이지입니다.

- 라이브: https://townhouseteluce-dotcom.github.io/centluce/
- 구성: `index.html` · `assets/style.css` · `assets/app.js` · `assets/img/`

## 자주 고치는 곳

| 바꾸고 싶은 것 | 위치 |
| --- | --- |
| 전화번호 | `index.html`에서 `010-4825-7879` 전체 검색 후 교체 (`tel:010-4825-7879`, `sms:` 번호는 `assets/app.js`의 `TEL`) |
| 가격 문구 | `index.html`의 `약 5억 7,400만 원선`, PRICE 섹션 |
| 위치 문구 | `index.html`의 `둔전 일대` |
| 도면 | PLAN 섹션의 `.ph-frame` 자리에 `<img src="assets/img/plan.jpg" alt="34평형 평면도">`로 교체 |
| 전화번호를 바꿀 때 | `index.html`의 `010-4825-7879` 전체 검색 후 교체 (`tel:010-4825-7879`, `assets/app.js`의 `TEL`) |
| 예시 이미지 | `assets/img/exterior-web.jpg/.webp`, `living-web`, `terrace-web` 파일을 같은 이름으로 덮어쓰기 |
| 색·서체 | `assets/style.css` 맨 위 `:root` 변수 |

> 예시 이미지는 AI로 만든 참고 이미지입니다. 실제 현장 사진·도면이 들어오면 반드시 교체하고, 캡션(`※ 이미지 예시 …`)도 함께 정리하세요.

## 전용 도메인 연결

1. 도메인(예: `centluce5.kr`) 구입 후 DNS에서 `CNAME` 레코드를 `townhouseteluce-dotcom.github.io`로 지정
2. 이 저장소 루트에 `CNAME` 파일을 만들어 도메인 한 줄 입력 (예: `centluce5.kr`)
3. GitHub → Settings → Pages → Custom domain에 같은 도메인 입력 후 `Enforce HTTPS` 체크

## 배포

`main` 브랜치에 푸시하면 GitHub Pages가 자동으로 다시 올립니다. (1~2분 소요)

```
git add -A && git commit -m "내용 수정" && git push
```

> `style.css`·`app.js`를 고쳤을 때는 `index.html`의 `?v=20261209b` 부분을 임의의 새 값(예: `20261210`)으로 바꿔 주세요. 방문자 브라우저가 옛 CSS를 계속 쓰는 것을 막는 표시입니다.

## 유의

- 정식 분양(본사) 물량과 별도로 진행되는 앞 필지 물량 안내이며, 금액·사양은 기준값입니다.
- 이미지·문구에 실제와 다른 단정 표현(준공, 즉시 입주 등)을 넣지 마세요.
