document.addEventListener("DOMContentLoaded", () => {
  const elements = document.querySelectorAll("h2, pre, p, h3");
  elements.forEach((el, i) => {
    el.classList.add("fade-in");
    el.style.animationDelay = `${i * 0.2}s`;
  });
});
