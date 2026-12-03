// ========================================
// 이리스 공식 정보 및 출처
// ========================================

export const source =
  "https://cafe.naver.com/f-e/cafes/31612827/articles/2316?boardtype=L&menuid=87&referrerAllArticles=false";

export const channels = [
  ["이리스 IRIS", "https://www.youtube.com/@IRISLove1004/videos"],
  ["우당탕탕 이리스", "https://www.youtube.com/@우당탕탕이리스"],
  ["공식 팬카페", "https://cafe.naver.com/iris2514"],
  ["X (트위터)", "https://x.com/seon29613"],
];

// ========================================
// 멤버 데이터 타입
// ========================================

export type Member = {
  id: string;
  name: string;
  english: string;
  image: string;

  // 위키 디자인 색상
  color: string;
  light: string;

  // 실제 퍼스널 컬러
  colors: string[];

  intro: string;
  description: string;
  profile: [string, string][];
  links: string[][];

  equipment: {
    name: string;
    specs: string[][];
  }[];

  guides: string[];
  signature: string;
  fan: string;
};

// ========================================
// 멤버별 정보
// ========================================

export const members: Member[] = [

  // ========================================
  // 1. 이라 🩷
  // ========================================

  {
    id: "ira",
    name: "이라★",
    english: "LeeRa",
    image: "/ira.png",

    // 하트 기준 위키 색상
    color: "#D98EAD",
    light: "#F8ECEF",

    // 실제 퍼스널 컬러
    colors: ["#F7DDD6", "#3E223A"],

    intro: "나 이라 종겜스 고양이를 사랑하고 소통하는 게임쟁이",
    description: "영원한 큐트 허당 리더",

    profile: [
      ["생년월일", "영원한 20살 | 3월 19일"],
      ["국적", "한쿡사람"],
      ["신체", "키 158cm | 몸무게 158mb"],
      ["MBTI | 혈액형", "INFP(FT반반) | 0형"],
      ["크루", "이리스"],
      ["동아리", "이리스만으로도 바쁘다."],
      ["오시 마크", "🩷"],
      ["팬덤명", "캣시키"],
      ["인사말", "라하 / 라바"],
      ["첫 방송일", "2024년 3월 10일"],
      ["방송 시간", "주로 저녁 8시 이후"],
      ["휴방일", "일주일에 2번 주로 월, 목"],
    ],

    links: [
      ["SOOP", "https://www.sooplive.com/station/star52"],
      ["YouTube", "https://www.youtube.com/channel/UC4fJqaP880wnBH3fzEsgW_Q"],
    ],

    equipment: [
      {
        name: "컴퓨터",
        specs: [
          ["그래픽", "NVIDIA GeForce RTX 4080 SUPER"],
          ["CPU", "AMD Ryzen 7 7800X3D 8-Core Processor"],
          ["RAM", "32GB"],
        ],
      },
    ],

    guides: [
      "프로필",
      "규칙",
      "룰렛 확률표",
      "공겜 저금통",
    ],

    signature: "캣시키콘 (SOOP / 네이버 카페)",
    fan: "나는이라 너는 캣시키",
  },

  // ========================================
  // 2. 유상츄 💛
  // ========================================

  {
    id: "sangchu",
    name: "유상츄",
    english: "YOUSANGCHU",
    image: "/sangchu.png",

    // 하트 기준 위키 색상
color: "#F4D35E",
light: "#FFF6D6",

    // 실제 퍼스널 컬러
    colors: ["#4EA089", "#EDB2B1"],

    intro: "난 상츄! 오 들뜬 상츄!",
    description: "내가 들떴었나봐.. 들뜬 상츄",

    profile: [
      ["생년월일", "2월 16일"],
      ["국적", "한국"],
      ["신체", "방송에 까발려졌지만 비공"],
      ["MBTI | 혈액형", "INFP | O형"],
      ["크루", "이리스"],
      ["동아리", "없음"],
      ["오시 마크", "🥬"],
      ["팬덤명", "모종이"],
      ["인사말", "모하 | 츄하 / 모바 | 츄바"],
      ["첫 방송일", "2024년 12월 28일"],
      ["방송 시간", "평일 아침 10시 | 저녁 7시\n주말 오후"],
      ["휴방일", "주 2회 랜덤"],
    ],

    links: [
      ["SOOP", "https://www.sooplive.com/station/hiyam2411"],
      ["YouTube", "https://www.youtube.com/@유상츄-u"],
      ["개인 팬페이지", "https://sangchu-fanpage.vercel.app/"],
      ["방송 일정", "https://sangchu-fanpage.vercel.app/schedule"],
      ["노래책", "https://sangchu-fanpage.vercel.app/songbook"],
    ],

    equipment: [
      {
        name: "송출컴",
        specs: [
          ["그래픽", "RTX 5070 Ti 16GB"],
          ["CPU", "AMD 라이젠 9 9900X"],
          ["RAM", "32GB"],
          ["메인보드", "ASUS ROG STRIX B650E-E GAMING WIFI"],
          ["SSD", "마이크론 Crucial T500 1TB"],
          ["파워", "슈퍼플라워 1000W GOLD"],
          ["CPU 쿨러", "ARCTIC Liquid Freezer III PRO 360"],
          ["캡처보드", "AVerMedia GC571"],
        ],
      },
      {
        name: "게임컴",
        specs: [
          ["그래픽", "RTX 4070 Ti SUPER 16GB"],
          ["CPU", "AMD 라이젠 7 9700X"],
          ["RAM", "32GB"],
          ["메인보드", "ASRock B650M Pro RS"],
          ["SSD", "솔리다임 P44 Pro 1TB + 2TB (총 3TB)"],
          ["파워", "NEWZEN 750W GOLD"],
          ["CPU 쿨러", "DARKFLASH Ellsworth D21"],
        ],
      },
    ],

    guides: [
      "방송 규칙",
      "츄무위키",
      "노래책",
    ],

    signature: "시그니처",
    fan: "모종이",
  },

  // ========================================
  // 3. 세온 💚
  // ========================================

  {
    id: "seon",
    name: "세온",
    english: "Seon",
    image: "/seon.png",

    // 하트 기준 위키 색상
    color: "#3E7363",
    light: "#E9F6E1",

    // 실제 퍼스널 컬러
    colors: ["#E6FCCE", "#3E7363", "#151515"],

    intro: "안녕하세요! 세온임니당💚",
    description: "우리 팀의 중심! 사랑스러운 노력파 메인보컬",

    profile: [
      ["생년월일", "영원한 22살 | 12월 12일"],
      ["국적", "코리아"],
      ["신체(키)", "163M"],
      ["MBTI | 혈액형", "ISTP | B형"],
      ["크루", "이리스"],
      ["동아리", "우모친 ?"],
      ["오시 마크", "💚"],
      ["팬덤명", "공주"],
      ["인사말", "온하 / 온바"],
      ["첫 방송일", "2025년 9월 1일"],
      ["방송 시간", "매일매일 오고 싶을 때 와요\n보통 오후 8시"],
      ["휴방일", "주 2회 쉬고 싶을 때"],
    ],

    links: [
      ["SOOP", "https://www.sooplive.com/station/seon12"],
      ["YouTube", "https://www.youtube.com/@세온-seon"],
    ],

    equipment: [
      {
        name: "컴퓨터",
        specs: [
          ["그래픽", "RTX 5070 Ti"],
          ["CPU", "AMD 라이젠 7800X3D"],
          ["RAM", "64GB"],
        ],
      },
    ],

    guides: [
      "방송 규칙",
      "룰렛 안내",
      "노래책",
      "룰렛 확률표",
    ],

    signature: "시그니처",
    fan: "공주",
  },

  // ========================================
  // 5. 루빗 💙
  // ========================================

  {
    id: "rubit",
    name: "루빗",
    english: "RUBIT",
    image: "/rubit.png",

    // 하트 기준 위키 색상
    color: "#398BCB",
    light: "#E7F3FC",

    // 실제 퍼스널 컬러
    colors: ["#9DBEDB", "#52B0FF", "#F4D06F"],

    intro: "",
    description: "최고 똑순이 귀요미 우주토끼",

    profile: [
      ["생년월일", "2001년 8월 30일"],
      ["국적", "대한민국"],
      ["신체(키)", "161cm"],
      ["MBTI | 혈액형", "ISFP 지만 P 제외 다 반반 | B형"],
      ["크루", "이리스(IRIS)"],
      ["동아리", "두두동"],
      ["오시 마크", "💙"],
      ["팬덤명", "레블"],
      ["인사말", "루하 / 루바"],
      ["첫 방송일", "2022년 4월 20일"],
      ["방송 시간", "평일 저녁 10시~12시 / 주말 게릴라"],
      ["휴방일", "매주 수요일 고정 휴방"],
      ["플랫폼 현황", "SOOP / 유튜브 / 다시보기 / 노래 쇼츠"],
      ["SNS", "프로필 / 인스타그램 / X(구 트위터)"],
    ],

    links: [
      ["SOOP", "https://www.sooplive.com/station/bluerabbit01"],
      ["YouTube", "https://www.youtube.com/@루빗_0"],
      ["다시보기", "https://www.youtube.com/@bluerabbit0830"],
    ],

    equipment: [
      {
        name: "송출컴",
        specs: [
          ["그래픽", "NVIDIA GeForce RTX 3050"],
          ["CPU", "AMD Ryzen 5 5600X 6-Core Processor"],
          ["RAM", "32GB"],
        ],
      },
      {
        name: "게임컴",
        specs: [
          ["그래픽", "NVIDIA GeForce RTX 5060"],
          ["CPU", "AMD Ryzen 7 9800X3D 8-Core Processor"],
          ["RAM", "32GB"],
        ],
      },
    ],

    guides: [
      "노래책",
      "시참 규칙",
      "업보 시트지",
      "룰렛 확률표",
    ],

    signature: "안농 나는 루따기 (SOOP / 네이버 카페)",
    fan: "레블",
  },

  // ========================================
  // 4. 류새백 🤍
  // ========================================

  {
    id: "sebek",
    name: "류새백",
    english: "saebeag",
    image: "/sebek.png",

    // 하트 기준 위키 색상
    color: "#888888",
    light: "#EEEEF0",

    // 실제 퍼스널 컬러
    colors: ["#FFFFFF", "#BDBDBD", "#191919"],

    intro: "오후 11시에 만나는거 잊지마랑!!🩶",
    description: "꼬순내 나는 강아지 같은 음색 GOAT",

    profile: [
      ["생년월일", "0살 | 8월 18일"],
      ["국적", "우주"],
      ["신체(키)", "162.2cm"],
      ["MBTI | 혈액형", "ISTP | B형"],
      ["크루", "이리스 (IRIS)"],
      ["동아리", "어푸어푸"],
      ["오시 마크", "🤍 | 🩶"],
      ["팬덤명", "항성"],
      ["인사말", "류하 / 류바"],
      ["첫 방송일", "2024년 10월 16일"],
      ["방송 시간", "저녁 11시~2시"],
      ["휴방일", "화 / 목 (또는 월 / 목)"],
    ],

    links: [
      ["SOOP", "https://www.sooplive.com/station/seharug"],
      ["YouTube", "https://www.youtube.com/@saebeag__0"],
    ],

    equipment: [
      {
        name: "컴퓨터",
        specs: [
          ["그래픽", "MSI GeForce RTX 5070 VENTUS/INSPIRE/SHADOW 3X OC"],
          ["CPU", "AMD Ryzen 5 7500F"],
          ["RAM", "DDR5 44800 A-DATA AD5U560016G-S"],
        ],
      },
    ],

    guides: [
      "방송 규칙",
      "노래책",
      "업보 시트지",
      "룰렛 확률표",
    ],

    signature: "새백티콘 (SOOP / 네이버 카페)",
    fan: "항성",
  },
];

// ========================================
// 커버곡 데이터 타입
// ========================================

export type Cover = {
  title: string;
  artists: string[];
  type: "단체" | "개인" | "유닛";
  url?: string;
};

// ========================================
// 기존 커버곡 목록
// ========================================

export const covers: Cover[] = [
  {
    title: "블레싱",
    artists: ["단체"],
    type: "단체",
  },
  {
    title: "봄꿈",
    artists: ["류새백"],
    type: "개인",
  },
  {
    title: "만개화",
    artists: ["세온"],
    type: "개인",
  },
  {
    title: "고양이",
    artists: ["코스모"],
    type: "개인",
  },
  {
    title: "나 아이돌 선언",
    artists: ["이라"],
    type: "개인",
  },
  {
    title: "테두리",
    artists: ["수아"],
    type: "개인",
  },
  {
    title: "DRIVE",
    artists: ["루빗"],
    type: "개인",
  },
  {
    title: "POP/STAS",
    artists: ["세온", "코스모", "루빗"],
    type: "유닛",
  },
  {
    title: "아딱질",
    artists: ["이라", "류새백", "수아"],
    type: "유닛",
  },
  {
    title: "풍선",
    artists: ["단체"],
    type: "단체",
  },
  {
    title: "MONSTER",
    artists: ["세온", "코스모"],
    type: "유닛",
  },
  {
    title: "자파리파크",
    artists: ["이라", "루빗"],
    type: "유닛",
  },
  {
    title: "스타게이저",
    artists: ["세온", "류새백"],
    type: "유닛",
  },
  {
    title: "연의 편지",
    artists: ["코스모"],
    type: "개인",
  },
  {
    title: "푸름과 여름",
    artists: ["루빗"],
    type: "개인",
    url: "https://youtu.be/LAyb0DAXrd8",
  },
  {
    title: "'날씨의아이'OST",
    artists: ["류새백"],
    type: "개인",
    url: "https://youtu.be/4ZjKm_VqfkM",
  },
  {
    title: "귀엽기만하면 안되나요?",
    artists: ["이라"],
    type: "개인",
    url: "https://youtu.be/byjCzf_YcHk",
  },
  {
    title: "괴물이 피는 숲",
    artists: ["세온"],
    type: "개인",
    url: "https://youtu.be/eqUmkhzbk6s",
  },
  {
    title: "0+0",
    artists: ["이라", "류새백"],
    type: "유닛",
  },
  {
    title: "하얀 그리움",
    artists: ["루빗", "세온"],
    type: "유닛",
  },
];