/*
  🎮 게임 목록
  새 게임을 추가하려면:
  1) html 파일을 games 폴더에 올려요. (예: games/20101.html)
  2) 아래 목록에 { ... }, 한 덩어리를 복사해서 붙이고 내용을 바꿔요.

  file   : games 폴더 안의 파일 이름
  title  : 게임 이름
  desc   : 한 줄 설명
  by     : "teacher"(선생님 게임) 또는 "student"(학생 게임)
  author : 만든 사람 (학생은 학번만, 예: "20101")
  tags   : 단원 태그 (예: ["세포호흡"], ["광합성"], ["면역"])
  emoji  : 카드에 보일 그림 하나 (선택)
  thumb  : 썸네일 이미지 경로 (선택, 예: "thumbs/20101.png")
  url    : 다른 사이트에 있는 게임이면 file 대신 주소를 적어요 (선택)
*/
const GAMES = [
  { file: "respiration-stairs.html", title: "세포호흡 무한의 계단", desc: "포도당이 되어 계단을 오르며 효소를 밟고 해당 과정부터 산화적 인산화까지 지나가요.", by: "teacher", author: "선생님", tags: ["세포호흡"], emoji: "🪜" },
  { file: "atp-factory.html", title: "효돌이의 ATP 공장", desc: "효소 효돌이와 함께 포도당과 산소로 ATP를 만들어 세포들의 의뢰를 해결해요.", by: "teacher", author: "선생님", tags: ["세포호흡"], emoji: "🏭" },
  { file: "cell-climb-racing.html", title: "셀 클라임 레이싱", desc: "세포의 테두리를 따라 달리는 나노카 레이스. 구조물을 지나면 도감 카드가 열려요.", by: "teacher", author: "선생님", tags: ["세포 구조"], emoji: "🏎️" },
  { file: "survive-bacteria.html", title: "살아남아라 세균", desc: "숙주 몸속에서 먹고 분열하고 진화하며 15세대까지 버텨 보는 세균 키우기.", by: "teacher", author: "선생님", tags: ["세균", "진화"], emoji: "🦠" },
  { file: "life-merge.html", title: "생명 머지 프로토타입", desc: "생물을 합치고 번식시켜 생태계를 완성하는 머지 게임.", by: "teacher", author: "선생님", tags: ["생태계"], emoji: "🌱" },
  { file: "quark-to-universe.html", title: "쿼크에서 우주까지", desc: "같은 단계끼리 합쳐 쿼크부터 우주까지 점점 더 큰 세계를 만들어요.", by: "teacher", author: "선생님", tags: ["자연의 구성"], emoji: "🌌" },
  { file: "factcheck.html", title: "팩트체크: 광고 속 거짓말을 찾아라", desc: "화장품·건강식품 광고를 근거 카드로 검증하고, 틀린 곳을 과학 개념으로 밝혀 써요.", by: "teacher", author: "선생님", tags: ["세포와 물질대사"], emoji: "🔍" },
  { file: "fencing.html", title: "펜싱 — 플뢰레 에페 사브르", desc: "세 가지 무기를 실제 규칙(우선권, 유효면) 그대로 겨루는 CPU 대전 펜싱.", by: "teacher", author: "선생님", tags: ["스포츠"], emoji: "🤺" },
  { file: "20118.html", title: "오버쿡드 - 세포질 주방의 해당과정", desc: "세포질 주방에서 재료를 모아 포도당을 분해하는 해당과정 요리 게임.", by: "student", author: "20118", tags: ["세포호흡"], emoji: "🍳" },
  { file: "20119.html", title: "광합성 대전쟁", desc: "빛과 물, 이산화 탄소를 모아 명반응과 캘빈 회로를 돌리며 식물 기지를 지키는 게임. 광합성 제한 요인 퀴즈가 나와요. 가로 화면.", by: "student", author: "20119", tags: ["광합성"], emoji: "⚔️" },
  { file: "20501.html", title: "Cell Energy Adventure", desc: "햇빛, 물, 이산화 탄소를 모아 광합성을 일으키는 모험 게임.", by: "student", author: "20501", tags: ["광합성"], emoji: "🌱" },
  { file: "20505.html", title: "SoliTCA", desc: "카드를 옮겨 TCA 회로의 순서를 완성하는 카드 게임.", by: "student", author: "20505", tags: ["세포호흡"], emoji: "🃏" },
  { file: "20505_new.html", title: "SoliTCA (새 버전)", desc: "20505 기획 그대로 다시 만든 버전. 빨강·검정을 번갈아 TCA 회로 순서대로 카드를 쌓는 솔리테어. 모든 판을 깰 수 있고 힌트가 있어요.", by: "student", author: "20505", tags: ["세포호흡"], emoji: "🃏" },
  { file: "20317.html", title: "막사이공간", desc: "마이토콘드리아 내막의 숨은 방해자(짝풀림제, 억제제)를 찾아내는 추리 게임. 가로 화면.", by: "student", author: "20317", tags: ["세포호흡"], emoji: "🕵️" },
  { file: "20407.html", title: "세포 왕국을 구하자!", desc: "햇빛·물·이산화 탄소를 모아 광합성을 하고, 포도당과 산소를 마이토콘드리아 성에 전달해 90초 안에 ATP 100개를 모으는 점프 게임. 가로 화면.", by: "student", author: "20407", tags: ["광합성", "세포호흡"], emoji: "🏰" },
  { file: "20421.html", title: "세포호흡의 계단", desc: "해당과정부터 전자 전달까지, 계단을 오르며 포도당을 분해하고 돌발 퀴즈를 푸는 게임.", by: "student", author: "20421", tags: ["세포호흡"], emoji: "🪜" },
  { file: "20515.html", title: "광합성 로얄", desc: "명반응과 캘빈 회로로 포도당을 모아 카드를 내는 1:1 카드 대전.", by: "student", author: "20515", tags: ["광합성"], emoji: "👑" },
  { url: "https://cell-archive-lab.shinsushi4309.chatgpt.site/", title: "CELL ARCHIVE 세포 수집 연구소", desc: "퀴즈를 풀어 상자를 열고, 세포호흡과 광합성 카드를 모아 도감을 완성해요.", by: "student", author: "20308", tags: ["세포호흡", "광합성"], emoji: "🗃️" },
  { file: "20215.html", title: "TCA 팩토리", desc: "컨베이어 위 기계를 업그레이드하며 TCA 회로로 ATP 코인을 모으는 공장 게임. 가로 화면.", by: "student", author: "20215", tags: ["세포호흡"], emoji: "🏭" },
];
