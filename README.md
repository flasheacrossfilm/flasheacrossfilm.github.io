# 김여진 — 포트폴리오

포토그래퍼 · 비디오그래퍼 김여진의 원페이지 포트폴리오입니다.
빌드 도구 없이 `index.html`, `styles.css`, `script.js` 세 파일로만 동작합니다.

## 구성

| 파일 | 역할 |
| --- | --- |
| `index.html` | 전체 내용(히어로 · 작업 방식 · 작업물 · 장비 · 이력 · 연락처) |
| `styles.css` | 올리브 그린 다크 테마의 에디토리얼 스타일과 반응형 레이아웃 |
| `script.js` | 카테고리 탭 전환(위·아래 두 줄 동기화), 스크롤 위치 표시, 복사 버튼 토스트, 등장 애니메이션, 라이트박스 갤러리 |

프로필 사진은 `assets/profile-yeojin.jpg`(640×640, 흑백 현장 사진)를 히어로 왼쪽의 원형 프레임(120px, 모바일 88px)에 넣었습니다.
원형은 `styles.css` 의 `.avatar` 규칙(`border-radius: 50%`, `object-fit: cover`, 올리브 테두리)이 담당합니다.
원형 프로필은 누를 수 있는 버튼(`.avatar`, `data-gallery="profile"`)으로 감싸 두어,
누르면 같은 `#workLightbox` 가 원본 사진 한 장을 크게 보여 줍니다(좌우 화살표·장수 표시는 숨김).

## 로컬에서 보기

`index.html`을 브라우저로 열면 바로 보입니다. 폰트는 Pretendard(CDN)를 불러오고,
인터넷이 없으면 시스템 한글 폰트로 대체됩니다.

## GitHub Pages에 올리기

1. GitHub에서 새 저장소를 만듭니다. (예: `portfolio`)
2. 이 폴더의 세 파일을 저장소 최상위에 올립니다.
3. 저장소 **Settings → Pages** 에서 Source를 `Deploy from a branch`, Branch를 `main` / `/ (root)` 로 지정합니다.
4. 잠시 뒤 `https://<아이디>.github.io/portfolio/` 주소로 공개됩니다.

주소를 `https://<아이디>.github.io/` 처럼 저장소 이름 없이 쓰고 싶다면
저장소 이름을 `<아이디>.github.io` 로 만들면 됩니다.

## 내용 바꾸는 곳

- **작업물 카드**: `index.html`의 작업물 섹션이 `영화 · 드라마`, `영상 · 커머스 · 다큐`, `포토` 세 묶음(`.work-group`)으로 나뉘어 있고,
  묶음마다 `.work-grid` 가 하나씩 있습니다. 화면에는 한 번에 한 묶음만 나오고, 위와 아래의 탭(`.works-tabs`)을 눌러 바꿉니다.
  카드는 최신 작업이 위로 오도록 시간 역순으로 두고, 새 작업은 해당 묶음의 맨 위에 붙입니다.
  작품(영화 · 드라마)은 `영화 · 드라마` 묶음에, 라이브 커머스 · 예능 · 다큐멘터리는 `영상 · 커머스 · 다큐` 묶음에 넣습니다.
  카드를 추가하면 그 탭 버튼 안의 `<span class="tab-n">4</span>` 숫자도 함께 올려 주세요.
  카드마다 `shot-tag`(분야), `shot-count`(스틸 장수 배지), `chip`(역할)을 바꾸면 되고,
  외부 링크는 `.card-links` 안에 `.card-link` 로 달면 카드 갤러리 대신 그 주소로 새 창이 열립니다.
- **이력 항목**: `#history` 안 `.timeline` 의 `<li>` 를 복사해 연도를 바꿉니다.
- **자격증**: `#gear` 의 `.gear-list` 맨 아래 `자격증` 패널에서 `.spec-list` 의 `<li>`(이름 · 구분)를 고칩니다.
- **연락처**: `#contact` 의 `href`(`mailto:`, 인스타그램 주소)와 `data-copy` 값을 함께 바꿔 주세요.

## 썸네일 · 갤러리

작업물 썸네일 이미지는 `assets/works/` 폴더에 있고, 모든 카드가 실제 썸네일과 라이트박스 갤러리를 갖습니다.
《해마》(`haema-still-1.jpg`, `haema-still-2.jpg`, `haema-poster.jpg`),
《즐거운 나의》(`joyful-mine-1.jpg`~`5.jpg`, 메인 썸네일은 `joyful-mine-3.jpg` — 새벽 갯벌길),
《우리의 이름》(`our-name-still-1.jpg`, `our-name-still-2.jpg`, `our-name-poster.jpg`),
서사임당 라이브 커머스(`seosaimdang-1.jpg`~`4.jpg`, 메인 썸네일은 `seosaimdang-4.jpg` — 크리스마스 라이브 현장컷),
희영 인터뷰 토크 콘텐츠(`heeyoung-talk-3.jpg`, `heeyoung-talk-4.jpg`, 메인 썸네일은 `heeyoung-talk-3.jpg` — 세 사람이 소파에 앉아 손을 흔드는 와이드 컷, 두 번째는 희영 미디엄 컷),
김똘똘 BL 드라마 제작 비하인드(`ddol-bts-1.jpg`~`3.jpg`, 메인 썸네일은 `ddol-bts-1.jpg` — 헬스장 촬영 현장),
벨망×아이키 팝업&팬밋업 현장 스케치(`bellman-aiki-1.jpg`~`4.jpg`, 메인 썸네일은 `bellman-aiki-1.jpg` — 팝업 공간의 두 사람),
스튜디오 포토(`studio-photo-1.jpg`~`3.jpg`),
동물 및 풍경(`nature-animal-1.jpg`~`3.jpg`, 메인 썸네일은 `nature-animal-1.jpg` — 수조의 흰동가리)처럼
카드 썸네일을 누르면 라이트박스 갤러리가 열립니다.
《우리의 이름》·서사임당 카드는 카드의 아무 곳이나 눌러도 갤러리가 열리고,
카드 하단의 외부 링크(KMDb·예고편, 라이브·쇼츠)는 링크 주소로 새 창에서 열립니다.

```html
<button class="shot shot-photo" type="button" data-gallery="haema" aria-haspopup="dialog" aria-controls="workLightbox" aria-label="《해마》 스틸과 포스터 3장 크게 보기">
  <img src="assets/works/haema-still-1.jpg" alt="">
  <span class="shot-tag">단편영화</span>
  <span class="shot-count">스틸 · 포스터 3장</span>
</button>
```

`styles.css` 의 `.shot img` 규칙이 카드 비율(16:10)에 맞춰 잘라 보여 주고,
세로 사진은 `.shot-photo.is-portrait` 로 얼굴이 잘리지 않게 `object-position` 을 조정합니다.
9:16 세로 현장컷을 쓰는 서사임당 카드는 `.work-card-seosaimdang` 규칙에서 `center 33%` 로 잡아
호스트 얼굴과 손에 든 제품이 16:10 썸네일 세로 중앙에 오게 했습니다(상단 Team Brains 로고는 잘림).
벨망×아이키 카드도 9:16 세로 릴스에서 발췌한 스틸이라 `.work-card-bellman` 규칙에서 `center 30%` 로 잡아
두 사람의 얼굴이 16:10 썸네일 안에 들어오게 했습니다.
희영 토크콘텐츠 카드는 유튜브 16:9 원본에서 발췌해 16:10으로 중앙 크롭합니다.
갤러리에 들어갈 이미지 목록은 `script.js` 의 `galleries` 객체에서 고칩니다.
라이트박스 이미지 설명(caption)은 전부 비워 두었습니다. `styles.css` 의 `.lightbox-caption:empty` 규칙 때문에
설명이 없는 이미지는 캡션 영역이 아예 접혀 보입니다.
갤러리 모달 마크업은 `index.html` 맨 아래 `#workLightbox` 입니다.

## 작업물 카테고리 탭

작업물 섹션은 스크롤로 이어지는 목록이 아니라 세 탭으로 나누어 한 번에 한 묶음만 보여 줍니다.

| 탭 | 묶음 | `id` | 카드 수 |
| --- | --- | --- | --- |
| 영화 · 드라마 | 작품(웹드라마 · 단편 · 장편 독립영화) | `works-film` | 4 |
| 영상 · 커머스 · 다큐 | 라이브 커머스 · 토크 · 메이킹 · 브랜드 스케치 · 예능 · 다큐 | `works-video` | 7 |
| 포토 | 스튜디오 · 스냅 · 동물 및 풍경 | `works-photo` | 3 |

- 탭 버튼은 `.works-tabs` 안의 `role="tab"` 버튼 세 개이고, 누르면 해당 묶음만 `[hidden]` 이 풀립니다.
  첫 화면은 `영화 · 드라마` 탭입니다. 탭 순서와 이름을 바꾸려면 이 버튼들의 순서와 글자를 바꾸고,
  각 버튼의 `aria-controls` 와 묶음의 `id` 를 서로 맞춰 주세요.
- 같은 탭 줄이 두 군데 있습니다. 목록 위(`#works .section-body` 맨 앞)와 목록 아래(`.works-tabs-bottom`)인데,
  둘은 같은 묶음을 가리키므로 한쪽에서 고르면 다른 쪽의 선택 표시도 함께 바뀝니다.
  아래 줄은 긴 목록을 끝까지 내려온 뒤에도 다른 묶음으로 넘어갈 수 있게 둔 것으로,
  아래 줄에서 고르면 새 묶음의 첫 카드가 보이도록 작업물 섹션 맨 위로 부드럽게 올라갑니다(고정 헤더 높이만큼 여유).
  버튼 `id` 는 줄마다 달라야 하므로 아래 줄은 `works-tab-film-bottom` 처럼 `-bottom` 을 붙였고,
  `aria-controls` 는 두 줄 모두 같은 묶음 `id` 를 가리킵니다. 묶음을 추가하면 두 줄에 함께 넣어 주세요.
- 마우스·터치뿐 아니라 키보드로도 쓸 수 있습니다. 탭에 초점을 두고 `←` `→` 로 옮기고, `Home` `End` 로 처음·끝 탭으로 갑니다.
  아래 줄에서 키보드로 옮기면 화면도 함께 작업물 위로 올라가고 초점은 위 줄의 같은 탭으로 옮겨 갑니다.
- `#works-film`, `#works-video`, `#works-photo` 로 들어오면 그 탭이 열린 채로 작업물 섹션에 도착합니다.
- 인스타그램 링크는 히어로의 연락 버튼, 이력 사이드바의 연락처, 연락처 섹션에만 있고 작업물 섹션에는 없습니다.
- 스크립트가 없으면 탭 줄은 보이지 않고 세 묶음이 예전처럼 위에서 아래로 모두 나옵니다.

## 참고

- 색은 `styles.css` 맨 위 `:root` 변수에서 한 번에 바꿀 수 있습니다. 올리브 그린 테마는
  배경 `--bg: #111510`, 본문 `--fg: #F2F4EC`, 포인트 `--accent: #A3BC78` 세 값이 중심입니다.
- 모든 링크는 실제 주소(인스타그램, 메일)만 사용했습니다.
