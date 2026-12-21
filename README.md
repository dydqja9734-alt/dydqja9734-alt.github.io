# 내 프로젝트 포트폴리오

주소: https://dydqja9734-alt.github.io

HTML, CSS, JavaScript만으로 만든 포트폴리오 사이트입니다. 빌드 과정이 없어서 GitHub Pages에 그대로 올리면 바로 동작해요.

## 파일 구성

| 파일 | 역할 |
|---|---|
| `index.html` | 페이지 구조(이름, 소개 문구, 연락처) |
| `style.css` | 디자인(색, 글꼴, 레이아웃) |
| `projects.js` | **프로젝트 목록**: 이 파일만 고치면 카드가 바뀌어요 |
| `main.js` | 필터, 검색, 상세 창 동작 |
| `assets/` | 프로젝트 스크린샷 이미지를 넣는 폴더 |

## 1. 내 정보로 바꾸기

1. `index.html`에서 이름(`박용범(종례7등)`), `hello@example.com`, GitHub 링크, 소개 문구를 내 것으로 바꿉니다.
2. `projects.js`에서 예시 프로젝트를 지우고 내 프로젝트를 넣습니다.
   - 스크린샷은 `assets/` 폴더에 넣고 `image: "assets/파일이름.png"`처럼 적으면 됩니다(16:9 비율 권장).
3. 색을 바꾸고 싶으면 `style.css` 맨 위 `:root`에 있는 `--accent`(주 색)와 `--accent2`(보조 색)만 고쳐도 사이트 전체 분위기가 바뀝니다.

## 2. 내 컴퓨터에서 미리 보기

`index.html`을 더블클릭해서 브라우저로 열면 됩니다.

## 3. GitHub Pages로 무료 배포하기

1. GitHub에서 새 저장소를 만듭니다.
   - 저장소 이름을 **`dydqja9734-alt.github.io`**로 하면 주소가 `https://dydqja9734-alt.github.io`가 됩니다.
   - 다른 이름(예: `portfolio`)으로 만들면 주소는 `https://dydqja9734-alt.github.io/portfolio`가 됩니다.
2. 이 폴더의 파일을 저장소에 올립니다.
   - 웹에서 올리려면 저장소 페이지의 **Add file → Upload files**로 파일을 끌어다 놓고 Commit을 누릅니다.
   - 터미널에서 올리려면 아래처럼 하면 됩니다.
     ```bash
     git remote add origin https://github.com/dydqja9734-alt/dydqja9734-alt.github.io.git
     git push -u origin main
     ```
3. 저장소의 **Settings → Pages**에서 Source를 **Deploy from a branch**로 두고, Branch를 `main`과 `/ (root)`로 선택한 뒤 Save를 누릅니다.
4. 1~2분 뒤 주소로 접속하면 사이트가 보입니다. 이후에는 파일을 고쳐서 올릴 때마다 자동으로 반영돼요.

## 나중에 해 볼 만한 것

- 개인 도메인(`내이름.dev` 등) 연결: Settings → Pages → Custom domain
- 프로젝트 상세 페이지를 따로 만들기
- 방문자 통계: Google Analytics나 GoatCounter(무료)

## 앱 다운로드 버튼

`apps/` 폴더에 올린 앱은 상세 창에 **⬇ 다운로드** 버튼이 자동으로 생깁니다. 받은 파일은 인터넷 없이 더블클릭해서 쓸 수 있어요.
다운로드 버튼을 숨기고 싶은 프로젝트는 `projects.js`에서 그 프로젝트에 `download: false`를 적으면 됩니다.
