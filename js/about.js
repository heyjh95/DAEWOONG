// 연혁: 영상처럼 일정한 속도로 계속 흐르고, 마우스를 올리면 멈춤
const SPEED = 50; // 1초에 움직이는 거리(px)

const slider = document.querySelector(".history-slider");
const track = slider.querySelector(".history-track");
const items = [...track.children];

// 목록을 한 벌 더 붙여 이음새 없이 반복
items.forEach((item) => {
  const clone = item.cloneNode(true);
  clone.setAttribute("aria-hidden", "true");
  track.append(clone);
});

let offset = 0; // 지금까지 흐른 거리
let jump = 0; // 화살표로 더 움직여야 할 거리
let paused = false;
let before;

slider.addEventListener("mouseenter", () => (paused = true));
slider.addEventListener("mouseleave", () => (paused = false));

// 화살표는 한 칸씩 이동
const step = () => track.scrollWidth / 2 / items.length;
document.querySelector(".sec2 .prev").addEventListener("click", () => (jump -= step()));
document.querySelector(".sec2 .next").addEventListener("click", () => (jump += step()));

function flow(now) {
  const time = Math.min((now - (before ?? now)) / 1000, 0.1); // 탭을 벗어났다 와도 튀지 않게
  before = now;

  const move = jump * Math.min(time * 8, 1);
  jump -= move;
  offset += move + (paused ? 0 : SPEED * time);

  const half = track.scrollWidth / 2;
  offset = ((offset % half) + half) % half;
  track.style.transform = `translate3d(${-offset}px, 0, 0)`;

  requestAnimationFrame(flow);
}

requestAnimationFrame(flow);

// 성과: 화면에 보이면 숫자가 0부터 올라감
const COUNT_TIME = 1500;

function countUp(el) {
  const end = el.textContent;
  const value = Number(end.replace(/,/g, ""));
  const digits = end.split(".")[1]?.length ?? 0;
  const format = { minimumFractionDigits: digits, maximumFractionDigits: digits };
  let start;

  function tick(now) {
    start ??= now;
    const rate = Math.min((now - start) / COUNT_TIME, 1);
    const eased = 1 - (1 - rate) ** 3; // 끝으로 갈수록 천천히
    el.textContent = (value * eased).toLocaleString("en-US", format);
    if (rate < 1) requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

const counter = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      counter.unobserve(entry.target);
      countUp(entry.target);
    });
  },
  { threshold: 1 },
);

document.querySelectorAll(".count").forEach((el) => counter.observe(el));
