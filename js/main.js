// Mobile menu
const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav");
if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
}

// Back to top button
const toTop = document.querySelector(".to-top");
if (toTop) {
  window.addEventListener("scroll", () => toTop.classList.toggle("show", window.scrollY > 500));
  toTop.addEventListener("click", () => window.scrollTo({ top: 0 }));
}

// Filter buttons (Things to Do, Local Cuisine)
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

// Gallery lightbox
const lightbox = document.querySelector(".lightbox");
if (lightbox) {
  const big = lightbox.querySelector("img");
  const cap = lightbox.querySelector("p");
  document.querySelectorAll(".gallery button").forEach((btn) => {
    btn.addEventListener("click", () => {
      const img = btn.querySelector("img");
      if (!img) return;
      big.src = img.src;
      big.alt = img.alt;
      cap.textContent = btn.parentElement.querySelector("figcaption")?.textContent || "";
      lightbox.classList.add("open");
      lightbox.querySelector(".close").focus();
    });
  });
  const close = () => lightbox.classList.remove("open");
  lightbox.addEventListener("click", (e) => { if (e.target === lightbox || e.target.classList.contains("close")) close(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
}

// Climate chart.
// Fill in the average monthly rainfall in mm (Jan to Dec) from a source you can cite,
// then name that source on the Credits page. While any value is null the chart stays hidden.
const RAINFALL_MM = [null, null, null, null, null, null, null, null, null, null, null, null];

const chart = document.querySelector("#climate-chart");
if (chart) {
  if (RAINFALL_MM.some((v) => v === null)) {
    chart.innerHTML = '<p class="todo">Add the 12 monthly rainfall figures to RAINFALL_MM in js/main.js and the chart will draw itself here.</p>';
  } else {
    const max = Math.max(...RAINFALL_MM);
    const names = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    chart.innerHTML =
      '<div class="bars" role="img" aria-label="Bar chart of average monthly rainfall in millimetres">' +
      RAINFALL_MM.map((v) => `<div class="bar" style="height:${(v / max) * 85}%"><span>${v}</span></div>`).join("") +
      '</div><div class="months">' + names.map((n) => `<div>${n}</div>`).join("") + "</div>";
  }
}

// Scroll progress bar and header shadow
const progress = document.querySelector(".progress");
const header = document.querySelector(".site-header");
const onScroll = () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  if (progress) progress.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
  if (header) header.classList.toggle("scrolled", window.scrollY > 10);
};
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Reveal elements as they scroll into view, with a small stagger inside grids
const targets = document.querySelectorAll(
  "main h2, main .lead, main section p, .card, .quick-links a, .facts, details, .gallery figure, .table-scroll, .chart, .map, .video, .filters"
);
targets.forEach((el) => {
  if (el.closest(".lightbox") || el.closest(".card-body") || el.closest("details > div") || el.closest(".video p")) return;
  el.classList.add("reveal");
  const sibs = el.parentElement.matches(".grid, .quick-links, .gallery") ? [...el.parentElement.children] : null;
  if (sibs) el.style.setProperty("--d", (sibs.indexOf(el) % 4) * 90 + "ms");
});
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
} else {
  document.querySelectorAll(".reveal").forEach((el) => el.classList.add("in"));
}

// Chart bars need an index for their staggered growth
document.querySelectorAll(".bar").forEach((b, i) => b.style.setProperty("--i", i));
