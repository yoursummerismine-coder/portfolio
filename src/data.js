const STILLS_LB = [
  "/stills/lb-01.jpg",
  "/stills/lb-02.jpg",
  "/stills/lb-03.jpg",
  "/stills/lb-04.jpg",
  "/stills/lb-05.jpg",
  "/stills/lb-06.jpg",
];

const STILLS_TC = [
  "/stills/tc-01.jpg",
  "/stills/tc-02.jpg",
  "/stills/tc-03.jpg",
];

const STILLS_TB = [
  "/stills/tb-01.jpg",
  "/stills/tb-02.jpg",
  "/stills/tb-03.jpg",
];

// The fourth supplied still is the user-selected lead image.
const STILLS_ICARUS = [
  "/stills/icarus-04.jpg",
  "/stills/icarus-01.jpg",
  "/stills/icarus-02.jpg",
  "/stills/icarus-03.jpg",
  "/stills/icarus-05.jpg",
  "/stills/icarus-06.jpg",
  "/stills/icarus-07.jpg",
  "/stills/icarus-08.jpg",
];

const NEW_BALANCE_WINTER = "NewBalance X Winter";

export const COMMERCIALS = [
  {
    id: "new-balance-winter-escape",
    title: "The Raw Iconic",
    subtitle: "이스케이프 바람막이",
    officialTitle: "뉴발란스 | The raw iconic 이스케이프 바람막이",
    brand: NEW_BALANCE_WINTER,
    cardLabel: NEW_BALANCE_WINTER,
    year: "2026",
    role: "AI Background Cleanup · AC",
    image: "/commercials/new-balance-winter-escape.jpg",
    imageAlt: "WINTER in a New Balance windbreaker against a purple studio background",
    imageWidth: 1920,
    imageHeight: 1080,
    watchUrl: "https://youtu.be/jN1Aq4CmN1U",
  },
  {
    id: "new-balance-winter-flying77",
    title: "Flying77 Goose Down",
    subtitle: "Boundless, from city to outdoors",
    officialTitle: "뉴발란스 l Flying77 Goose down l boundless, from city to outdoors WINTER (Main)",
    brand: NEW_BALANCE_WINTER,
    cardLabel: NEW_BALANCE_WINTER,
    year: "2026",
    role: "AI Background Cleanup · AC",
    image: "/commercials/new-balance-winter-flying77.jpg",
    imageAlt: "WINTER in a gray New Balance down jacket with city buildings behind her",
    imageWidth: 1920,
    imageHeight: 1080,
    watchUrl: "https://youtu.be/3y55lCNbdpY",
  },
];

export const FILMS = [
  {
    id: 5,
    title: "X를 정리하는 문제",
    category: "Short Film",
    year: "2027 (Expected)",
    role: "Director of Photography · DI Colorist · Co-Editor",
    director: "강은규",
    format: "Digital — ARRI ALEXA Mini",
    duration: "In Post-Production",
    stills: ["/stills/x-01.jpg", "/stills/x-02.jpg", "/stills/x-03.jpg", "/stills/x-04.jpg", "/stills/x-05.jpg", "/stills/x-06.jpg", "/stills/x-07.jpg", "/stills/x-08.jpg", "/stills/x-09.jpg", "/stills/x-10.jpg", "/stills/x-11.jpg", "/stills/x-12.jpg", "/stills/x-13.jpg", "/stills/x-14.jpg"],
    watchUrl: null,
  },
  {
    id: 1,
    title: "Ear Candle",
    titleKr: "이봉",
    category: "Short Film",
    year: "2027 (Expected)",
    role: "Director of Photography · DI Colorist",
    director: "Park Jinyeong",
    format: "Digital — Sony Burano",
    duration: "In Post-Production",
    description:
      "A portrait of disconnection — between a person and the world surrounding them. Deep shadows and stark contrast carve out the isolation, letting darkness speak as loudly as light.",
    stills: STILLS_LB,
    watchUrl: null,
    watchLabel: null,
  },
  {
    id: 4,
    title: "Icarus",
    titleKr: "이카로스",
    category: "AI Short Film",
    cardLabel: "AI Film",
    year: "2026",
    role: "Director · AI Artist",
    director: "Kyujin Choi",
    format: "Generative AI",
    duration: "3 min 02 sec",
    durationLabel: "Runtime",
    description:
      "Reimagining the myth beyond hubris, Icarus follows a young man who chooses freedom over the safety of a life controlled by his father — climbing toward the sun even as his wings begin to fail.",
    stills: STILLS_ICARUS,
    stillAspect: "2940 / 1260",
    stillWidth: "2200",
    stillHeight: "943",
    watchUrl: null,
    showFilmAvailability: false,
  },
  {
    id: 2,
    title: "Trash Can",
    titleKr: "쓰레기통",
    category: "Short Film",
    year: "2024",
    role: "Director of Photography",
    director: "Kim Boae",
    format: "Digital — Sony FX6",
    duration: "19 min",
    description:
      "Fluorescent corridors and muted daylight frame quiet acts of care and loss. The camera holds its distance — observing rather than intruding — finding meaning in the objects people carry and the spaces they pass through.",
    stills: STILLS_TC,
    watchUrl: null,
    showFilmAvailability: false,
  },
  {
    id: 3,
    title: "How to Dispose of Tangerine Box",
    titleKr: "귤박스를 처리하는 방법",
    category: "Short Film",
    year: "2023",
    role: "Gaffer",
    director: "Cha Hyunseo",
    format: "",
    duration: "",
    description:
      "Warm practicals and soft window light fill a domestic interior where two people navigate the small, unspoken weight of being together. As gaffer, the goal was to let every lamp in the room do the storytelling.",
    stills: STILLS_TB,
    watchUrl: null,
    watchLabel: null,
  },
];

const CREW_CREDITS = [
  { id: 22, title: "베스트슬립 Z10 블랙 모션베드", titleEn: "", year: "2026", role: "AC", director: "—", format: "Commercial", watchUrl: "https://www.youtube.com/watch?v=UiSyvvFMKQQ" },
  { id: 21, title: "마르디 메크르디 × 세븐틴 정한", titleEn: "", year: "2026", role: "AC", director: "—", format: "Campaign", watchUrl: "https://www.instagram.com/p/Dd7kqitD4BT/" },
  { id: 20, title: "아이우에오", titleEn: "A I W E O", year: "2026", role: "2nd AC", director: "—", format: "Music Video", watchUrl: "https://youtu.be/awlTdqgNRf0" },
  { id: 2, title: "쿠쿠 리네이처 메디킨하이", titleEn: "", year: "2026", role: "3rd AC", director: "—", format: "Commercial", watchUrl: "https://youtu.be/hMEBRDtd_BQ" },
  { id: 3, title: "누가 내 십자가를 훔쳐갔는가?", titleEn: "", year: "2025", role: "3rd AC", director: "—", format: "Feature Film" },
  { id: 4, title: "[MV] 유라 (youra) - 1993년", titleEn: "", year: "2025", role: "3rd AC", director: "—", format: "Music Video", watchUrl: "https://youtu.be/yku7P10DqRc" },
  { id: 19, title: "물고기도 숨을 쉰다", titleEn: "", year: "2024", role: "Assistant Director", director: "—", format: "Short Film" },
  { id: 6, title: "스카이 스위트 한강브릿지 서울", titleEn: "", year: "2024", role: "3rd AC", director: "—", format: "Commercial" },
  { id: 7, title: "힙지로딕댱인2 | EP16. 속성소개팅 (ENG SUB) 'HIPJIRO WORKERS' EP16. Quick Blind Date", titleEn: "", year: "2024", role: "3rd Assistant Director", director: "—", format: "Web Drama", watchUrl: "https://youtu.be/bOL6O_E-crM" },
  { id: 8, title: "KNOCKONMYDOOR '천재 아니 바보 (Genius no Fool)’ Official M/V", titleEn: "", year: "2024", role: "2nd AC", director: "—", format: "Music Video", watchUrl: "https://youtu.be/YbRmHyu3aBU" },
  { id: 9, title: "OVERBOOKING", titleEn: "", year: "2023", role: "Director of Photography", director: "—", format: "Short Film" },
  { id: 10, title: "[2023 무비히어로 캠페인 영상] 궐한자에게 권리란 없다. (With 궐사대장 박성웅)", titleEn: "", year: "2023", role: "Assistant Director", director: "—", format: "Campaign", watchUrl: "https://youtu.be/lBRC4-yV1KA" },
  { id: 11, title: "막세판", titleEn: "", year: "2023", role: "2nd AC", director: "—", format: "Short Film" },
  { id: 12, title: "얼씨구", titleEn: "", year: "2023", role: "3rd AC", director: "—", format: "Short Film" },
  { id: 14, title: "좋아요", titleEn: "", year: "2022", role: "Director of Photography", director: "—", format: "Short Film" },
  { id: 15, title: "나의 연필은 무기가 되어", titleEn: "", year: "2022", role: "Set Helper", director: "—", format: "Short Film" },
  { id: 16, title: "5월이란?", titleEn: "", year: "2022", role: "Gaffer", director: "—", format: "Documentary" },
  { id: 17, title: "낚시", titleEn: "", year: "2022", role: "3rd AC", director: "—", format: "Short Film" },
  { id: 18, title: "잔아 박물관 홍보 영상", titleEn: "", year: "2020", role: "Director · DP · Editor", director: "—", format: "Viral Video" },
  { id: 25, title: "Cleaning", titleEn: "", year: "2026 (Unreleased)", role: "Director of Photography", director: "—", format: "Film" },
];

const CREW_FILM_IDS = { 1: 1, 2: 5, 3: 13, 4: 23, 5: 24 };

const filmCredits = FILMS.map((film) => ({
  id: CREW_FILM_IDS[film.id] ?? `film-${film.id}`,
  title: film.titleKr ?? film.title,
  titleEn: film.titleKr ? film.title : "",
  year: film.year,
  role: film.role,
  director: film.director ?? "—",
  format: film.category,
  projectKey: `film-${film.id}`,
  watchUrl: film.watchUrl ?? null,
}));

const commercialCredits = COMMERCIALS.map((work) => ({
  id: `commercial-${work.id}`,
  title: work.title,
  titleEn: work.subtitle,
  year: work.year,
  role: work.role,
  director: "—",
  format: `Commercial · ${work.brand}`,
  projectKey: work.id,
}));

// Use the year at the beginning of the public date label. Preserve the
// editorial order within each year; place undated credits after dated work.
export const FILMOGRAPHY = [...filmCredits, ...CREW_CREDITS, ...commercialCredits].sort(
  (a, b) => (Number.parseInt(b.year, 10) || 0) - (Number.parseInt(a.year, 10) || 0),
);
