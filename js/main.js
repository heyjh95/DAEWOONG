const header = document.querySelector(".header");
let lastY = 0;

window.addEventListener("scroll", () => {
  const currentY = window.scrollY;
  if (currentY > lastY) {
    header.classList.add("hide");
  } else {
    header.classList.remove("hide");
  }

  lastY = currentY;
});
