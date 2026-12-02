import "./styles.css";

const root = document.documentElement;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;

/* ─── Name: RAJABOV fills the width, Sirojiddin scales with it ─── */
function fitName() {
  const name = document.querySelector(".name");
  if (!name) return;
  const a = name.querySelector(".name__a .name__in");
  const target = name.clientWidth;
  name.style.setProperty("--fs-a", "100px");
  const w = a.getBoundingClientRect().width || 1;
  let fs = (100 * target) / w;
  // keep it cinematic but leave room for the portrait on short screens
  fs = Math.min(fs, innerHeight * (innerWidth < 860 ? 0.2 : 0.255));
  name.style.setProperty("--fs-a", `${fs.toFixed(1)}px`);
  name.style.setProperty("--fs-b", `${(fs * 0.72).toFixed(1)}px`);

  // Desktop: the intro sits above the name — shrink the name until they no longer collide.
  const intro = document.querySelector(".intro");
  if (!intro || innerWidth < 860) return;
  const gap = 24;
  for (let i = 0; i < 12; i++) {
    const overlap = intro.getBoundingClientRect().bottom + gap - name.getBoundingClientRect().top;
    if (overlap <= 0 || fs <= 72) break;
    fs = Math.max(72, fs * 0.92);
    name.style.setProperty("--fs-a", `${fs.toFixed(1)}px`);
    name.style.setProperty("--fs-b", `${(fs * 0.72).toFixed(1)}px`);
  }
}

/* ─── Mobile menu ─── */
function bindMenu() {
  const btn = document.querySelector(".menu-btn");
  const menu = document.getElementById("menu");
  if (!btn || !menu) return;
  const label = btn.querySelector("span");
  const set = (open) => {
    btn.setAttribute("aria-expanded", String(open));
    label.textContent = open ? "Yopish" : "Menyu";
    root.classList.toggle("menu-open", open);
    document.body.style.overflow = open ? "hidden" : "";
    if (open) menu.hidden = false;
    else setTimeout(() => !root.classList.contains("menu-open") && (menu.hidden = true), 800);
  };
  btn.addEventListener("click", () => set(btn.getAttribute("aria-expanded") !== "true"));
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && root.classList.contains("menu-open")) {
      set(false);
      btn.focus();
    }
  });
  menu.addEventListener("click", (e) => e.target.closest("a") && set(false));
}

/* ─── Subtle parallax on the portrait (scroll + pointer) ─── */
function bindParallax() {
  const layers = [...document.querySelectorAll("[data-parallax] img")];
  if (!layers.length) return;
  let mx = 0, my = 0, frame = 0;
  const update = () => {
    frame = 0;
    for (const img of layers) {
      const box = img.parentElement.closest("[data-parallax]").getBoundingClientRect();
      if (box.bottom < 0 || box.top > innerHeight) continue;
      const py = Math.min(scrollY, innerHeight) * 0.12 + my * 10;
      img.style.setProperty("--py", `${py.toFixed(1)}px`);
      img.style.setProperty("--mx", `${(mx * -14).toFixed(1)}px`);
    }
  };
  const req = () => frame || (frame = requestAnimationFrame(update));
  addEventListener("scroll", req, { passive: true });
  if (finePointer) {
    addEventListener("pointermove", (e) => {
      mx = e.clientX / innerWidth - 0.5;
      my = e.clientY / innerHeight - 0.5;
      req();
    }, { passive: true });
  }
  update();
}

/* ─── Cinematic timecode (24 fps) ─── */
function bindTimecode() {
  const el = document.querySelector("[data-timecode]");
  if (!el || reduced) return;
  const start = performance.now();
  const pad = (n) => String(n).padStart(2, "0");
  const tick = () => {
    const t = (performance.now() - start) / 1000;
    const f = Math.floor((t % 1) * 24);
    const s = Math.floor(t) % 60;
    const m = Math.floor(t / 60) % 60;
    el.textContent = `00:${pad(m)}:${pad(s)}:${pad(f)}`;
    setTimeout(tick, 1000 / 24);
  };
  tick();
}

/* ─── Scroll reveal ─── */
function bindReveal() {
  const els = document.querySelectorAll("[data-reveal]");
  if (reduced || !("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add("is-visible");
        io.unobserve(e.target);
      }
    }
  }, { rootMargin: "0px 0px -10% 0px" });
  els.forEach((el, i) => {
    el.style.transitionDelay = `${i * 0.1}s`;
    io.observe(el);
  });
}

/* ─── Copy phone number ─── */
function bindCopy() {
  const toast = document.querySelector(".toast");
  let timer;
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        toast.textContent = "Raqam nusxalandi ✓";
      } catch {
        toast.textContent = btn.dataset.copy;
      }
      toast.classList.add("is-on");
      clearTimeout(timer);
      timer = setTimeout(() => toast.classList.remove("is-on"), 2200);
    });
  });
  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
}

/* ─── Page transitions ───
   Browsers with cross-document View Transitions (Chrome, Edge, Safari 18.2+)
   morph the portrait between pages in CSS. Others get a dark fade. */
const supportsCrossDocVT = "onpagereveal" in window && "startViewTransition" in document;
function bindTransitions() {
  if (supportsCrossDocVT || reduced) return;
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href]");
    if (!a || a.target === "_blank" || a.hasAttribute("download") || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || url.pathname === location.pathname || !/\.html$|\/$/.test(url.pathname)) return;
    e.preventDefault();
    document.body.classList.add("is-leaving");
    setTimeout(() => (location.href = url.href), 520);
  });
  addEventListener("pageshow", (e) => e.persisted && document.body.classList.remove("is-leaving"));
}
addEventListener("pagereveal", (e) => {
  if (e.viewTransition) document.body.classList.add("via-vt");
});

/* ─── Boot ─── */
async function boot() {
  bindMenu();
  bindCopy();
  bindTransitions();
  try {
    await document.fonts.ready;
  } catch {}
  fitName();
  let raf = 0;
  addEventListener("resize", () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(fitName);
  });
  if (!reduced) bindParallax();
  bindTimecode();
  bindReveal();
  const img = document.querySelector("[data-parallax] img");
  if (img && !img.complete) await Promise.race([img.decode().catch(() => {}), new Promise((r) => setTimeout(r, 1400))]);
  requestAnimationFrame(() => document.body.classList.add("is-ready"));
}
boot();
