const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Navigation bar, progress line, back to top and hero parallax
const nav = document.querySelector(".site-nav");
const progress = document.querySelector(".progress-line");
const toTop = document.querySelector(".to-top");
const heroMedia = document.querySelector(".hero-media");
const onScroll = () => {
  const y = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  nav?.classList.toggle("solid", y > 40);
  toTop?.classList.toggle("show", y > 600);
  if (progress) progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  if (heroMedia && !reduceMotion && y < window.innerHeight) heroMedia.style.transform = `translateY(${y * 0.28}px)`;
};
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();
toTop?.addEventListener("click", () => window.scrollTo({ top: 0 }));

// Filter pills (Things to Do, Local Cuisine)
document.querySelectorAll(".filters").forEach((group) => {
  const items = document.querySelectorAll(group.dataset.target + " [data-cat]");
  group.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    group.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b === btn));
    const cat = btn.dataset.filter;
    items.forEach((el) => { el.hidden = cat !== "all" && el.dataset.cat !== cat; });
  });
});

// Gallery lightbox (Bootstrap modal). Only opens for tiles that hold a real photo.
const lightboxEl = document.querySelector("#lightbox");
if (lightboxEl) {
  const modal = new bootstrap.Modal(lightboxEl);
  const open = (fig) => {
    const img = fig.querySelector("img");
    if (!img) return;
    lightboxEl.querySelector("img").src = img.src;
    lightboxEl.querySelector("img").alt = img.alt;
    lightboxEl.querySelector("p").textContent = fig.querySelector("figcaption")?.textContent || "";
    modal.show();
  };
  document.querySelectorAll(".gallery-grid figure").forEach((fig) => {
    fig.addEventListener("click", () => open(fig));
    fig.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(fig); } });
  });
}

// 3D tilt on cards (mouse only)
if (!reduceMotion && window.matchMedia("(hover: hover)").matches) {
  document.querySelectorAll(".tilt").forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transition = "transform .08s linear, box-shadow .5s";
      el.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-8px)`;
    });
    el.addEventListener("mouseleave", () => { el.style.transition = ""; el.style.transform = ""; });
  });
}

// Climate chart.
// Fill in the average monthly rainfall in mm (Jan to Dec) from a source you can cite,
// then name that source on the Credits page. While any value is null the chart stays hidden.
const RAINFALL_MM = [null, null, null, null, null, null, null, null, null, null, null, null];

const chart = document.querySelector("#climate-chart");
if (chart) {
  if (RAINFALL_MM.some((v) => v === null)) {
    chart.innerHTML = '<p class="todo mb-0">Add the 12 monthly rainfall figures to RAINFALL_MM in js/main.js and the chart will draw itself here.</p>';
  } else {
    const max = Math.max(...RAINFALL_MM);
    const names = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    chart.innerHTML =
      '<div class="bars" role="img" aria-label="Bar chart of average monthly rainfall in millimetres">' +
      RAINFALL_MM.map((v, i) => `<div class="bar" style="height:${(v / max) * 100}%;--i:${i}"><span>${v}</span></div>`).join("") +
      '</div><div class="months">' + names.map((n) => `<div>${n}</div>`).join("") + "</div>";
  }
}

// Reveal on scroll. Items inside a Bootstrap row arrive one after another.
document.querySelectorAll(".reveal").forEach((el) => {
  const row = el.closest(".row, .gallery-grid, .timeline");
  if (row && !el.style.getPropertyValue("--d")) {
    const sibs = [...row.querySelectorAll(".reveal")];
    el.style.setProperty("--d", (sibs.indexOf(el) % 4) * 110 + "ms");
  }
});
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
} else {
  document.querySelectorAll(".reveal").forEach((el) => el.classList.add("in"));
}
