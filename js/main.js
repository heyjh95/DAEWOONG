// 메인 비주얼 슬라이드
new Swiper(".main-swiper", {
  loop: true,
  speed: 800,
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
    pauseOnMouseEnter: true, // 마우스를 올리면 멈춤
  },
  pagination: {
    el: ".main-swiper .swiper-pagination",
    clickable: true,
  },
});

// 뉴스 슬라이드 (5초 자동 전환, 화살표 연결)
const newsData = [
  {
    img: "../images/main/news01.jpeg",
    title: "대웅제약, 의약품과 디지털을 하나로… 오픈이노베이션으로 ‘디지털융합의약품’ 시대 연다",
    body: "지난 16일 서울 강서구 대웅제약 마곡연구소에서 열린 ‘디지털융합의약품 개발기업 현장방문 및 간담회’에서 식품의약품안전처와 대웅제약 등 개발기업 관계자들이 기념촬영을 하고 있다. 대웅제약(대표이사 박성수·이창재)은 기존 의약품 연구개발 역량과 디지털헬스케어 사업 경험을 바탕으로 디지털융합의약품 개발을 추진한다고 30일 밝혔다. 오픈이노베이션을 통해 의약품과 디지털 기술을 결합하고, 환자와 의료진의 미충족 수요를 해결할 수 있는 새로운 치료 솔루션을 발굴하는 것이 목표다.",
  },
  {
    img: "../images/main/news03.jpg",
    title: "대웅제약 ‘나보타’, 쿠웨이트 공식 출시… 중동 7번째 출시국 확보",
    body: "대웅제약(대표이사 박성수·이창재)은 지난 11월 16일(현지시간) 쿠웨이트 래디슨 블루 호텔(Radisson Blu Hotel)에서 보툴리눔 톡신 나보타의 공식 론칭 심포지엄을 개최했다고 밝혔다. 이번 심포지엄은 현지 의료진 150여 명을 대상으로 진행됐으며, 피부과 전문의를 비롯한 현지 주요 의료계 인사들이 참석했다. 이번 쿠웨이트 출시로 나보타의 중동 지역 출시국은 총 7개국으로 늘어났다.",
  },
  {
    img: "../images/main/news02.jpg",
    title: "대웅제약, 자가면역질환 신약 ‘플로디시티닙’ 최적 용량 찾았다… 약물 반응 예측 모델 공개",
    body: "대웅제약(대표 박성수·이창재)은 11월 25일부터 27일까지 제주에서 열리고 있는 ‘2026 대한임상약리학회(KSCPT) 추계학술대회’에서 자가면역질환 신약 후보물질 ‘플로디시티닙(Plodicitinib, DWP212525)’의 임상 1상 데이터를 기반으로 한 집단 약동학·약력학(PopPK-PD) 모델링 연구 결과를 발표했다고 26일 밝혔다.",
  },
];

const newsThumb = document.querySelector(".news-thumb");
const newsImages = newsData.map((item) => `<img src="${item.img}" alt="" />`).join("");
newsThumb.innerHTML = `<div class="news-track">${newsImages}</div>`;
const newsTrack = newsThumb.querySelector(".news-track");
const newsContent = document.querySelector(".news-content");
const newsTitle = newsContent.querySelector(".heading03");
const newsBody = newsContent.querySelector("p");
const newsPrev = document.querySelector(".news-prev");
const newsNext = document.querySelector(".news-next");

let newsIndex = 0;
let newsTimer;

function showNews(index) {
  newsIndex = (index + newsData.length) % newsData.length;
  const item = newsData[newsIndex];

  // 이미지: 스와이프
  newsTrack.style.transform = `translateX(-${newsIndex * 100}%)`;

  // 제목·내용: 디졸브
  newsContent.classList.add("is-fade");
  setTimeout(() => {
    newsTitle.textContent = item.title;
    newsBody.textContent = item.body;
    newsContent.classList.remove("is-fade");
  }, 400);
}

// 뉴스 상자에 마우스를 올리면 멈춤
const newsBox = document.querySelector(".section02 .left");
let isNewsHover = false;

function startNewsTimer() {
  clearInterval(newsTimer);
  if (isNewsHover) return; // 올려둔 채 화살표를 눌러도 다시 돌지 않게
  newsTimer = setInterval(() => showNews(newsIndex + 1), 6000);
}

newsPrev.addEventListener("click", () => {
  showNews(newsIndex - 1);
  startNewsTimer();
});
newsNext.addEventListener("click", () => {
  showNews(newsIndex + 1);
  startNewsTimer();
});
[newsPrev, newsNext].forEach((el) => (el.style.cursor = "pointer"));

newsBox.addEventListener("mouseenter", () => {
  isNewsHover = true;
  clearInterval(newsTimer);
});
newsBox.addEventListener("mouseleave", () => {
  isNewsHover = false;
  startNewsTimer();
});

startNewsTimer();

// 섹션3 탭 (desc는 문단 단위 배열)
const tabData = [
  {
    img: "../images/main/sec0301.png",
    title: "대웅제약 임상개발팀 김동현 PL, 국제 계량약리학 학술대회 수상 쾌거 400여 편 중 상위 1%…",
    desc: [
      "인공지능(AI) 기반의 신약개발 혁신 노력이 세계적인 학술 무대에서 인정받았다. 대웅제약 임상의학센터 김동현 PL이 구축한 파킨슨병 정량적 시스템 약리학(QSP) 모델 연구가 세계 최대 계량약리학 학술대회에서 우수 연구로 선정되는 영예를 안은 것이다.",
      "글로벌 학회가 인정한 AI 신약개발 역량 국제계량약리학회(ISoP)가 주최하는 미국 계량약리학 학술대회(ACoP, American Conference on Pharmacometrics)는 매년 글로벌 제약사, 미국 식품의약국(FDA) 등 규제기관, 모델링 전문기업 연구진 1,000여 명이 참가하는 세계 최대 규모의 계량약리학 학회다. 올해는 2026년 10월 11일부터 14일까지 미국 메릴랜드주 내셔널하버에서 열렸다.",
      "김동현 PL이 수상한 ‘Quality Abstract Award’는 제출된 전체 초록 400여 편 중 과학적 완성도가 가장 뛰어난 3편(상위 약 1%)에만 수여되는 오픈 경쟁 부문 상이다. 학생 부문과 분리되어 글로벌 빅파마 및 학계 시니어 연구자들과 동일한 조건에서 경쟁하는 분야로, 직전 3년간 암젠(Amgen), 다케다(Takeda), 제넨텍(Genentech), BMS(Bristol Myers Squibb) 등 글로벌 제약사 연구진이 수상해 왔다. 김동현 PL의 연구는 올해 GSK, Incyte Corporation 등 글로벌 연구진과 함께 최종 3편에 선정되어 구두 및 포스터 발표에 초청받았다.",
    ],
  },
  {
    img: "../images/main/sec0302.png",
    title: "개인의 성장이 조직의 성장으로, 변화혁신과제가 이끈 GMP 관리 체계 고도화",
    desc: [
      "변화혁신과제는 구성원들이 스스로 업무상 난제를 발굴해 새로운 방식으로 해결하고, 그 과정에서 성장과 성과를 이끌어내는 시스템이다. '높은 목표'를 추구하는 대웅의 문화를 실제 업무 현장에서 구현하는 핵심 도구이기도 하다.",
      "지난 1편에서는 나보타사업본부가 이러한 변화혁신과제를 본부의 성장 동력으로 어떻게 활용하고 있는지 알아봤다. 이번 편에서는 나보타 QA팀 밸리데이션 파트 한송이 님의 이야기를 통해 변화혁신과제가 일궈낸 실제 현장의 변화를 살펴본다.",
      "■ 제조소별 달랐던 GMP 관리 체계, 변화혁신과제로 일원화",
      "한송이 님은 지난해, 제조소별로 상이했던 GMP 관리 체계를 글로벌 스탠다드에 맞춰 일원화하는 과제를 수행했다. 각 제조소마다 오랜 기간 축적된 설비와 공정, 고유의 업무 관행이 있었기에 일원화 과정에서 생산과 품질에 차질이 생기지 않도록 세심하게 접근해야 하는 난제였다.",
    ],
  },
  {
    img: "../images/main/sec0303.png",
    title: "\"반복·비효율 업무는 AI 에이전트에게\" 공간기획팀이 본질 업무에 집중하는 방식",
    desc: [
      "디지털 전환(Digital Transformation, DX)을 통해 업무 효율을 끌어올린 기업들이 다음 단계로 주목하는 것은 AI다. 단순히 반복 업무를 자동화하는 것을 넘어, 업무 방식 전반을 AI 중심으로 재설계하는 AI 전환(AI Transformation, AX)이 주요 화두로 떠오르고 있다.",
      "많은 직장인들이 상당 시간을 본업 자체보다 업무를 위한 준비, 소통, 서류 작업 등 부차적인 일을 하는 데 쏟는다. 문제는 이런 업무가 늘어날수록 본질 업무에 대한 고민과 기획에 집중할 시간은 줄어든다는 점이다.",
      "공간기획팀 윤희선 님은 AI와 바이브 코딩으로 이 문제를 해결했다. 반복되고 비효율적인 업무는 AI에게 맡기고, 자신은 사용자 관점의 공간 기획에 더 깊이 집중할 수 있는 환경을 만들었다.",
    ],
  },
];

const tabs = document.querySelectorAll(".section03 .img-box");
const tabPanel = document.querySelector(".section03 .tab-panel");
const panelImg = tabPanel.querySelector(".panel-img img");
const panelTitle = tabPanel.querySelector(".panel-title");
const panelDesc = tabPanel.querySelector(".panel-desc");

const DISSOLVE_TIME = 250;
let tabGhost;

// 전환 전에 이미지를 미리 받아 빈 화면이 보이지 않게 함
tabData.forEach((item) => (new Image().src = item.img));

function selectTab(tab, index) {
  if (tab.classList.contains("active")) return;

  tabs.forEach((el) => {
    el.classList.toggle("active", el === tab);
    el.setAttribute("aria-selected", el === tab);
  });

  // 크로스 디졸브: 이전 화면을 복제해 위에 덮고, 아래 내용을 바꾼 뒤 서서히 지움
  tabGhost?.remove();
  tabGhost = tabPanel.cloneNode(true);
  tabGhost.setAttribute("aria-hidden", "true");
  tabGhost.inert = true;
  Object.assign(tabGhost.style, {
    position: "absolute",
    top: `${tabPanel.offsetTop}px`,
    left: `${tabPanel.offsetLeft}px`,
    width: `${tabPanel.offsetWidth}px`,
    height: `${tabPanel.offsetHeight}px`,
    pointerEvents: "none",
  });
  tabPanel.after(tabGhost);

  const item = tabData[index];
  panelImg.src = item.img;
  panelTitle.textContent = item.title;
  panelDesc.innerHTML = item.desc.join("<br /><br />");

  const ghost = tabGhost;
  ghost.animate([{ opacity: 1 }, { opacity: 0 }], { duration: DISSOLVE_TIME, fill: "forwards" }).onfinish = () =>
    ghost.remove();
}

// 탭에 마우스를 올리면 해당 내용 선택, 5초 자동 전환은 멈추지 않음
let tabTimer;

function startTabTimer() {
  clearInterval(tabTimer);
  tabTimer = setInterval(() => {
    const next = ([...tabs].findIndex((el) => el.classList.contains("active")) + 1) % tabs.length;
    selectTab(tabs[next], next);
  }, 5000);
}

// 직접 고르면 그때부터 다시 5초
tabs.forEach((tab, index) => {
  const select = () => {
    selectTab(tab, index);
    startTabTimer();
  };
  tab.addEventListener("mouseenter", select);
  tab.addEventListener("focus", select);
  tab.addEventListener("click", select);
});

startTabTimer();

// 섹션4: 마우스를 올리면 해당 이미지 선택, 5초 자동 전환은 멈추지 않음
const cards = document.querySelectorAll(".section04 .card");
const previews = document.querySelectorAll(".section04 .preview img");
let previewIndex = 0;
let previewTimer;

function showPreview(index) {
  previewIndex = index;
  cards.forEach((el, i) => el.classList.toggle("active", i === index));
  previews.forEach((el, i) => el.classList.toggle("active", i === index));
}

function startPreviewTimer() {
  clearInterval(previewTimer);
  previewTimer = setInterval(() => showPreview((previewIndex + 1) % cards.length), 5000);
}

// 직접 고르면 그때부터 다시 5초
cards.forEach((card, index) => {
  const select = () => {
    showPreview(index);
    startPreviewTimer();
  };
  card.addEventListener("mouseenter", select);
  card.addEventListener("focus", select);
  card.addEventListener("click", select);
});

startPreviewTimer();

// 왼쪽 메뉴: 화면 가운데에 걸친 섹션을 표시
const sideLinks = document.querySelectorAll(".side-nav a");
const sideTargets = [...sideLinks].map((link) => document.querySelector(link.hash));

const sideNav = document.querySelector(".side-nav");
const footer = document.querySelector(".footer");

function updateSideNav() {
  // 푸터가 보이기 시작하면 메뉴 숨김
  sideNav.classList.toggle("hide", footer.getBoundingClientRect().top < window.innerHeight - 40);

  const middle = window.innerHeight / 2;
  const current = sideTargets.findLast((el) => el.offsetHeight && el.getBoundingClientRect().top <= middle);
  sideLinks.forEach((link, i) => link.classList.toggle("active", sideTargets[i] === current));
}

window.addEventListener("scroll", updateSideNav, { passive: true });
window.addEventListener("resize", updateSideNav);
updateSideNav();

