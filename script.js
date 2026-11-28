// Mark the page as JS-enabled so reveal animations only apply when scripts run
document.documentElement.classList.add("js");

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Mobile menu
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});
navLinks.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  })
);

// Reveal on scroll + skill bars + counters
const countUp = (el) => {
  const target = Number(el.dataset.count);
  const start = performance.now();
  const duration = 900;
  const tick = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    el.textContent = Math.round(target * progress);
    if (progress < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      el.classList.add("in");
      const fill = el.querySelector(".bar i");
      if (fill) fill.style.width = fill.dataset.level + "%";
      el.querySelectorAll("[data-count]").forEach(countUp);
      observer.unobserve(el);
    });
  },
  { threshold: 0.15 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Highlight the nav link of the section on screen
const sections = document.querySelectorAll("header[id], section[id]");
const links = document.querySelectorAll(".nav-links a");
const spy = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((a) =>
        a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id)
      );
    });
  },
  { rootMargin: "-40% 0px -55% 0px" }
);
sections.forEach((s) => spy.observe(s));

// Design gallery: show the gradient placeholder if an image file is missing
document.querySelectorAll(".work img").forEach((img) => {
  const markMissing = () => {
    img.remove();
    const work = img.closest(".work");
    if (work) work.classList.add("no-img");
  };
  // Only react to a real load error. Checking img.complete here wrongly
  // flags lazy-loaded images that have not started loading yet.
  img.addEventListener("error", markMissing);
});

// Design gallery: filters
const filterBtns = document.querySelectorAll(".filter");
filterBtns.forEach((btn) =>
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
    const cat = btn.dataset.filter;
    document.querySelectorAll(".work").forEach((work) => {
      work.classList.toggle("hide", cat !== "all" && work.dataset.cat !== cat);
    });
  })
);

// Design gallery: lightbox
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
const lbCaption = document.getElementById("lbCaption");

const closeLightbox = () => {
  lightbox.hidden = true;
  lbImg.src = "";
};
document.querySelector(".gallery").addEventListener("click", (e) => {
  const work = e.target.closest(".work");
  const img = work && work.querySelector("img");
  if (!img) return;
  lbImg.src = img.src;
  lbImg.alt = img.alt;
  lbCaption.textContent = work.querySelector("h3").textContent;
  lightbox.hidden = false;
});
lightbox.addEventListener("click", (e) => {
  if (e.target !== lbImg) closeLightbox();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
});

// Copy email button
const copyBtn = document.getElementById("copyEmail");
copyBtn.addEventListener("click", async () => {
  const email = copyBtn.dataset.email;
  const original = copyBtn.innerHTML;
  try {
    await navigator.clipboard.writeText(email);
    copyBtn.innerHTML = 'Copied! <span class="arrow">✓</span>';
  } catch {
    copyBtn.innerHTML = email + ' <span class="arrow">⧉</span>';
  }
  setTimeout(() => (copyBtn.innerHTML = original), 1800);
});
