// =====================================================================
//  내 프로젝트 목록 — 이 파일만 고치면 사이트 내용이 바뀝니다.
// ---------------------------------------------------------------------
//  title     : 프로젝트 이름
//  summary   : 카드에 보이는 한 줄 설명
//  desc      : 상세 창에 보이는 긴 설명
//  category  : 분류 (필터 버튼이 자동으로 만들어집니다)
//  tags      : 사용한 기술
//  year      : 만든 해
//  image     : 썸네일 이미지 경로 (예: "assets/todo.png"). 없으면 색상 카드로 표시
//  color     : 이미지가 없을 때 쓸 두 가지 색
//  features  : 주요 기능 목록
//  links     : 버튼 목록 { label: "버튼 이름", url: "주소" }
// =====================================================================
window.SITE = {
  skills: ["HTML/CSS", "JavaScript", "React", "Python", "Flutter", "Firebase", "Figma"]
};

window.PROJECTS = [
  {
    title: "우리반 자리배치",
    summary: "명단을 붙여넣고 버튼 한 번으로 자리를 섞는 교실 자리배치 도구",
    desc: "학생 명단을 한 줄에 한 명씩 붙여넣으면 자리에 배치되고, 섞기 버튼으로 무작위 자리를 정합니다. 고정석과 빈자리는 그대로 두고, 드래그로 자리를 바꿀 수 있어요. 완성된 자리표는 이미지로 저장하거나 A4로 인쇄할 수 있습니다. 칠판·좌석표·색종이 세 가지 디자인 중 마음에 드는 것으로 열어 보세요. 명단은 내 컴퓨터의 브라우저 안에서만 처리됩니다.",
    category: "도구",
    tags: ["JavaScript", "html2canvas", "인쇄"],
    year: 2026,
    image: "assets/seat.png",
    color: ["#1f4a3d", "#3d7a63"],
    features: [
      "명단 붙여넣기로 한 번에 배치, 버튼 한 번으로 자리 섞기",
      "고정석·빈자리 지정, 드래그로 자리 교환",
      "되돌리기·다시 실행",
      "PNG 이미지 저장과 A4 가로·세로 인쇄",
      "칠판 · 좌석표 · 색종이 세 가지 디자인"
    ],
    links: [
      { label: "칠판 디자인", url: "apps/seat-chalkboard.html" },
      { label: "좌석표 디자인", url: "apps/seat-sheet.html" },
      { label: "색종이 디자인", url: "apps/seat-paper.html" }
    ]
  },
  {
    title: "결석신고서 작성기",
    summary: "학교 한글(.hwp) 양식에 결석 내용을 채워 바로 인쇄할 수 있게 만드는 도구",
    desc: "결석신고서를 손으로 쓰거나 한글에서 하나하나 고치던 일을 줄이려고 만들었습니다. 학생 정보와 결석 내용을 입력하면 학교 원본 한글 양식의 빈칸만 채워 .hwp 파일로 저장해 줍니다. 나이스 월별 출결현황 엑셀을 올리면 신고서가 필요한 학생을 찾아 여러 장을 한꺼번에 만들 수도 있어요. 입력한 내용과 파일은 모두 내 컴퓨터의 브라우저 안에서만 처리되고 인터넷으로 보내지지 않습니다.",
    category: "도구",
    tags: ["JavaScript", "HWP", "엑셀 불러오기"],
    year: 2026,
    image: "assets/absence-form.png",
    color: ["#2f5bd3", "#6f8cff"],
    features: [
      "학교 원본 한글 양식 그대로 빈칸만 채우기",
      "질병·감염병·생리·경조사 결석과 지각·조퇴 지원",
      "나이스 출결 엑셀에서 여러 학생 신고서를 한꺼번에 만들기(zip)",
      "결석확인서(2쪽)까지 자동 작성, 주말 뺀 일수 자동 계산"
    ],
    links: [
      { label: "앱 열기", url: "apps/absence-form.html" }
    ]
  },
  {
    title: "치이카와 급식알리미",
    summary: "우리 학교 급식 메뉴를 확인하고 매일 알림으로 받아 보는 웹앱",
    desc: "학교를 검색해 등록하면 날짜별 점심 메뉴를 보여 주고, 정해 둔 시간에 그날 메뉴를 알림으로 보내 줍니다. 알레르기 식품을 골라 두면 해당 음식이 메뉴에서 눈에 띄게 표시돼요. 휴대폰 홈 화면에 추가하면 앱처럼 쓸 수 있습니다. 급식 정보는 나이스(NEIS) 교육정보 개방 포털의 공개 데이터를 사용합니다.",
    category: "웹앱",
    tags: ["PWA", "웹 푸시 알림", "NEIS Open API"],
    year: 2026,
    image: "",
    color: ["#ff8fb1", "#ffc56b"],
    features: [
      "학교 검색 후 날짜별 중식 메뉴 확인",
      "매일 정한 시간에 급식 메뉴 알림",
      "알레르기 식품 19종 선택 시 메뉴에 경고 표시",
      "아이폰·안드로이드 홈 화면에 앱처럼 설치"
    ],
    links: [
      { label: "앱 열기", url: "https://chiikawa-meal.netlify.app/" }
    ]
  },
  {
    title: "오늘 할 일",
    summary: "하루 할 일을 3개로 제한하는 미니멀 투두 앱",
    desc: "할 일이 너무 많으면 오히려 아무것도 못 한다는 생각에서 출발했습니다. 하루 최대 3개만 적을 수 있고, 끝낸 일은 달력에 기록돼 꾸준함을 확인할 수 있어요.",
    category: "웹앱",
    tags: ["JavaScript", "LocalStorage", "PWA"],
    year: 2026,
    image: "",
    color: ["#2f5bff", "#35b8ff"],
    features: ["하루 3개 제한", "완료 기록 달력", "오프라인에서도 동작 (PWA)"],
    links: [
      { label: "데모 보기", url: "https://example.com" },
      { label: "GitHub", url: "https://github.com/dydqja9734-alt" }
    ]
  },
  {
    title: "산책 기록",
    summary: "걸은 경로와 사진을 지도에 남기는 모바일 앱",
    desc: "산책하면서 찍은 사진을 경로와 함께 저장하는 앱입니다. 지난 산책을 지도에서 다시 볼 수 있어요.",
    category: "모바일",
    tags: ["Flutter", "Firebase", "Maps API"],
    year: 2026,
    image: "",
    color: ["#11a37f", "#7bd88f"],
    features: ["GPS 경로 기록", "사진 위치 표시", "월별 산책 통계"],
    links: [
      { label: "Play 스토어", url: "https://play.google.com/" },
      { label: "GitHub", url: "https://github.com/dydqja9734-alt" }
    ]
  },
  {
    title: "가계부 분석기",
    summary: "은행 내역 CSV를 올리면 소비 패턴을 차트로 보여 주는 도구",
    desc: "매달 엑셀로 정리하던 가계부를 자동화했습니다. CSV 파일을 올리면 카테고리별 지출과 달별 변화를 차트로 보여 줍니다. 데이터는 브라우저 밖으로 나가지 않아요.",
    category: "도구",
    tags: ["Python", "Pandas", "Streamlit"],
    year: 2025,
    image: "",
    color: ["#ff7a59", "#ffb648"],
    features: ["CSV 자동 분류", "월별·카테고리별 차트", "예산 초과 알림"],
    links: [
      { label: "데모 보기", url: "https://example.com" },
      { label: "GitHub", url: "https://github.com/dydqja9734-alt" }
    ]
  },
  {
    title: "블록 퍼즐",
    summary: "한 손으로 즐기는 캐주얼 퍼즐 게임",
    desc: "출퇴근길에 한 손으로 할 수 있는 퍼즐 게임을 만들어 보고 싶었습니다. 캔버스 API로 직접 그렸고 효과음도 직접 만들었어요.",
    category: "게임",
    tags: ["JavaScript", "Canvas", "Web Audio"],
    year: 2025,
    image: "",
    color: ["#8a5cff", "#ff5ca8"],
    features: ["스와이프 조작", "최고 점수 저장", "효과음과 진동"],
    links: [
      { label: "플레이하기", url: "https://example.com" },
      { label: "GitHub", url: "https://github.com/dydqja9734-alt" }
    ]
  },
  {
    title: "스터디 타이머",
    summary: "친구와 함께 집중 시간을 공유하는 뽀모도로 타이머",
    desc: "혼자 공부할 때 집중이 잘 안 돼서, 친구들과 같은 방에서 타이머를 함께 돌리는 서비스를 만들었습니다.",
    category: "웹앱",
    tags: ["React", "Firebase", "실시간 DB"],
    year: 2025,
    image: "",
    color: ["#0e1222", "#2f5bff"],
    features: ["실시간 함께 타이머", "주간 집중 리포트", "방 초대 링크"],
    links: [
      { label: "데모 보기", url: "https://example.com" },
      { label: "GitHub", url: "https://github.com/dydqja9734-alt" }
    ]
  },
  {
    title: "이 포트폴리오",
    summary: "지금 보고 있는 사이트. 라이브러리 없이 직접 만들었어요",
    desc: "HTML, CSS, JavaScript만으로 만든 정적 사이트이고 GitHub Pages로 무료로 호스팅합니다. projects.js 파일 하나만 고치면 프로젝트가 추가됩니다.",
    category: "웹앱",
    tags: ["HTML/CSS", "JavaScript", "GitHub Pages"],
    year: 2026,
    image: "",
    color: ["#35b8ff", "#2f5bff"],
    features: ["태그 필터와 검색", "상세 보기 창", "다크 모드 자동 대응"],
    links: [
      { label: "GitHub", url: "https://github.com/dydqja9734-alt/dydqja9734-alt.github.io" }
    ]
  }
];
