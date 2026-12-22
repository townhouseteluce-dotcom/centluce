# 센트루체 (용인 처인구 · 둔전역 역세권) 랜딩 페이지

용인특례시 처인구 포곡읍 영문리 **센트루체** 안내용 단독 랜딩 페이지입니다.

- 라이브: https://wkhousing.com/
- 구성: `index.html` · `assets/style.css` · `assets/app.js` · `assets/img/` · `assets/video/`
- 상담·예약 번호: **010-4825-7879** (우경컨설팅)
- **2026-12-22 전면 개편**: 실제 현장 촬영 영상 4종(`tour-interior.mp4`, `tour-entry.mp4`, `tour-room.mp4`, `tour-terrace.mp4` — 2026-12-12 현장 방문 촬영 무편집 실사)과 실사 사진(외관 6컷·실내 5컷·노을 2컷, 가상 연출 없음) 중심으로 재구성했습니다. 기존 AI·슬라이드 홍보영상(`exterior.mp4`·`interior.mp4`)과 가상 연출 실내 사진, 유튜브 쇼츠 임베드는 모두 제거했습니다.
- **2026-12-22 밤 최신 홍보영상(v2) · 연출컷 10 반영**: 구글 드라이브 `센트루체_영상5편_1222`의 쇼츠 v2 4편(`센트루체_쇼츠1~4_v2.mp4` → `assets/video/short-v2-1~4.mp4`, 720×1280, H.264, 무음, faststart)과 포스터(`assets/img/poster-v2-1~4.jpg`), `센트루체_연출컷10_1222`의 연출컷 9장(`assets/img/c-v2-01~09.jpg/.webp`, 1080×1440, cent_04는 드라이브 404로 미반영)을 반영했습니다. 기존 홍보영상 `cut-a~d`·`poster-cut-a~d`·가상컷 `c-int/c-terrace/c-park`는 제거했습니다. 연출컷이 들어가는 PHOTO 섹션에는 `※ 일부 이미지는 이해를 돕기 위한 연출 이미지입니다.` 고지를 표기합니다. 쇼츠 v2는 드라이브 원본(하단 배너 `010-4825-7879`)을 720×1280·무음·faststart로 다시 인코딩했고, 포스터도 원본 커버(`010-4825-7879`)에서 720×1280으로 뽑았습니다. 가로 v2(`용인_센트루체_완벽정리_가로_v2.mp4`)는 제목·부제 겹침과 번호 하단 잘림 렌더 오류로 제외했습니다.

## 안내 조건 (2026-12-12 가격 정정)

| 구분 | 내용 |
| --- | --- |
| 맞춤설계 | **5억 7,200만 원** (34평 기준, 빈 필지에 새로 짓는 세대) · 이 금액만 페이지에 표기 |
| 즉시입주 | 가격 **비공개** — 페이지에는 `방문 상담 시 안내`로만 표기 (지어진 3세대, 바로 입주 가능) |
| 실입주금 | **2억대부터 상담 가능** (금액 확정은 상담 기준) |
| 단지·입지 | 경사 입지 · 남향 위주 배치(세대별 상이) · 필지·양쪽 인도·차도 포함 **왕복 약 8m 단지 내 도로** · 단지 정비 양호 · 단지에서 **약 100m 나가면 왕복 4차선** 연결 |

> 2026-12-12 사용자 지시: 34평은 **5억 7,200만 원**으로 정확히 표기하고, **그 외 세대 가격은 열지 않고 상담 안내**로 처리. 즉시입주 가격을 다시 노출하지 말 것.

> 본사(정식 분양) 비교 문구는 넣지 않습니다. 이 페이지는 센트루체 단일 현장만 안내합니다.

## 자주 고치는 곳

| 바꾸고 싶은 것 | 위치 |
| --- | --- |
| 전화번호 | `index.html`에서 `010-4825-7879` 전체 검색 후 교체 (`tel:01048257879`), 문자 수신 번호는 `assets/app.js`의 `TEL`(`01048257879`)·`TEL_TEXT` |
| 상담 담당자 이름 | `index.html`의 담당 팀장 표기 전체 검색 (푸터 상담·개인정보 안내, 예약 카드, 폼 안내문) |
| 가격·조건 문구 | `index.html`의 PRICE(`.price-duo`) 섹션, HERO 문구 |
| 단지·입지 4가지 | `index.html`의 SITE(`.strength-grid`) 섹션 |
| 위치 문구 | `index.html`의 `둔전역`·`처인구` (2026-12-12부터 `용인 둔전` 단독 표기 대신 `용인 처인구` / `둔전역 역세권` 사용) |
| 도면 | PLAN 섹션의 `.ph-frame` 자리에 `<img src="assets/img/plan.jpg" alt="34평형 평면도">`로 교체 |
| 예시 이미지 | `assets/img/exterior-web.jpg/.webp`, `living-web`, `terrace-web` 파일을 같은 이름으로 덮어쓰기 |
| 색·서체 | `assets/style.css` 맨 위 `:root` 변수 |

> 예시 이미지는 AI로 만든 참고 이미지입니다. 실제 현장 사진·도면이 들어오면 반드시 교체하고, 캡션(`※ 이미지 예시 …`)도 함께 정리하세요.

## 방문예약 폼 구조 (중요)

이 페이지에는 **서버가 없습니다.** 예약 폼은 다음과 같이만 동작합니다.

1. 방문객이 성함·연락처·방문 희망일·문의를 입력하고 `문자 앱으로 보내기`를 누름
2. `assets/app.js`가 입력값을 정리해 `sms:01048257879?body=…`(Android) / `sms:01048257879&body=…`(iOS) 주소로 이동 → **방문객 휴대폰의 문자 앱**에 내용이 채워짐
3. 방문객이 문자 앱에서 **전송**을 눌러야 실제로 문자가 감 (이때만 010-4825-7879으로 접수)
4. 문자 앱이 열리지 않는 환경(PC 등)에서는 폼 아래에 대체 안내(내용 복사·문자 앱 다시 열기)가 나타남

- 자동 전송·자동 알림은 **없습니다.** Formspree·Google Apps Script·이메일·웹훅 연동은 되어 있지 않습니다.
- 문자 앱으로 넘기지 못했는데 "예약 완료"처럼 보이는 문구는 의도적으로 넣지 않았습니다. 실제 접수는 방문객이 문자를 전송했을 때만 됩니다.
- 예약 알림을 자동으로 받고 싶다면 별도 백엔드(또는 Formspree 같은 폼 서비스)와 수신 수단을 정한 뒤 붙여야 합니다.

## 전용 도메인 연결

1. 도메인(예: `centluce5.kr`) 구입 후 DNS에서 `CNAME` 레코드를 `townhouseteluce-dotcom.github.io`로 지정
2. 이 저장소 루트에 `CNAME` 파일을 만들어 도메인 한 줄 입력 (예: `centluce5.kr`)
3. GitHub → Settings → Pages → Custom domain에 같은 도메인 입력 후 `Enforce HTTPS` 체크

## 배포

`main` 브랜치에 푸시하면 GitHub Pages가 자동으로 다시 올립니다. (1~2분 소요)

```
git add -A && git commit -m "내용 수정" && git push
```

> `style.css`·`app.js`를 고쳤을 때는 `index.html`의 `?v=20261210d` 부분을 임의의 새 값(예: `20261211`)으로 바꿔 주세요. 방문자 브라우저가 옛 CSS/JS를 계속 쓰는 것을 막는 표시입니다.

## 검색 노출(SEO) 관리 — 2026-12-13 보강

| 항목 | 내용 |
| --- | --- |
| canonical | 모든 공개 페이지 head에 자기 주소로 1개만 |
| og / twitter | `og:url`·`og:image`(1200×630 JPEG)·`og:image:alt`·`twitter:card=summary_large_image` |
| OG 대표 이미지 | `assets/img/og-home.jpg`(홈) · `og-magazine.jpg`(칼럼 목록·칼럼 01) · `og-unit.jpg`(칼럼 02) — 낮 외관 실사 크롭 |
| 파비콘 | `favicon.svg`·`favicon.ico`·`favicon-32.png`·`favicon-192.png`·`favicon-512.png`·`apple-touch-icon.png` (2026-12-13 생성) |
| JSON-LD | 홈: WebSite·RealEstateAgent·RealEstateListing(34평 572,000,000원)·BreadcrumbList / 칼럼 목록: CollectionPage / 칼럼: Article·BreadcrumbList |
| 인증 | `naver-site-verification` 메타(홈), `google79b441060ba70d7b.html`(구글) |
| robots.txt | `Allow: /` + `Disallow: /report/` + `Sitemap: https://wkhousing.com/sitemap.xml` |
| sitemap.xml | 공개 4페이지 + 이미지 사이트맵 확장. **`/report/`는 넣지 않습니다.** |
| 내부 보고서 | `/report/`는 `noindex, nofollow` 유지 + robots.txt 제외 |

> 새 칼럼을 발행하면 ① `sitemap.xml`에 URL·`lastmod`·대표 이미지 추가 ② `magazine/index.html` 목록 카드 추가 ③ 필요하면 `magazine/`의 CollectionPage JSON-LD `hasPart`에도 추가.

## 유의

- 금액·사양은 기준값이며, 세대 위치·평수·잔금 조건에 따라 달라집니다. 즉시입주 여부는 세대별로 확인이 필요합니다.
- 이미지·문구에 확인되지 않은 단정 표현을 넣지 마세요.
- 상세 지번은 페이지에 쓰지 않고 상담 시 안내합니다.

- **2026-12-22 밤 2차(신규풀_1223) 연출컷 대개편**: 구글 드라이브 `신규풀_1223/센트루체`의 고화질 연출컷(1376×1840) 중 새 연출컷 5장(`1223_센트루체_07/06/08/09/10_연출.jpg` → `assets/img/c-v3-01~05.jpg/.webp`, 1080×1444)과 재업로드된 `cent_04.jpg`(히어로 컷 `assets/img/c-v3-hero.jpg/.webp`, 810×1440 크롭)을 반영했습니다. 히어로의 빈 세대 실사 영상(`hero-tour.mp4`·`poster-hero.jpg`)은 이미지 연출(가상) 컷으로 교체하고 파일을 제거했으며, PHOTO 02 실내·다락 6컷(`c-v2-01~06`)은 새 연출컷 5컷으로 교체(테라스·외관 `c-v2-07~09` 유지)했습니다. 1223 원본 중 실외 실사 5장(01~05)은 기존 보정 외관 사진과 중복·겨울 흙마당 컷이라 제외했습니다.
