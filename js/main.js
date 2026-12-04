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
