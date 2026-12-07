const header = document.querySelector(".header");
const section02 = document.querySelector(".section02");

let lastY = 0;

// 헤더 스크롤 숨김
window.addEventListener("scroll", () => {
  const currentY = window.scrollY;

  if (currentY > lastY) {
    header.classList.add("hide");
  } else {
    header.classList.remove("hide");
  }

  lastY = currentY;
});

// 두 번째 섹션 진입 감지
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        header.classList.add("dark");
      } else {
        header.classList.remove("dark");
      }
    });
  },
  {
    threshold: 0.1,
  },
);

observer.observe(section02);

// 메인 비주얼 슬라이드
new Swiper(".main-swiper", {
  loop: true,
  speed: 800,
  autoplay: {
    delay: 5000,
    disableOnInteraction: false,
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

function startNewsTimer() {
  clearInterval(newsTimer);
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

startNewsTimer();
