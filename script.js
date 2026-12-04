// ============================================================
//  Quantum Cat ($QCAT)
//  Paste the token's pump.fun page here once you want the buy
//  buttons to open it directly, e.g. "https://pump.fun/coin/<CA>"
// ============================================================
const PUMP_URL = "https://pump.fun";

document.querySelectorAll(".js-buy").forEach((a) => (a.href = PUMP_URL));

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- starfield ---------- */
(() => {
  const canvas = document.getElementById("stars");
  const ctx = canvas.getContext("2d");
  let w, h, dpr, stars = [], shooting = null;
  const colors = ["#ffffff", "#bfe6ff", "#7fe6ff", "#c9b5ff", "#ffe2a8"];

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.width = innerWidth * dpr;
    h = canvas.height = innerHeight * dpr;
    const count = Math.min(420, Math.floor((innerWidth * innerHeight) / 4200));
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: (Math.random() * 1.4 + 0.3) * dpr,
      c: colors[(Math.random() * colors.length) | 0],
      t: Math.random() * Math.PI * 2,
      s: 0.008 + Math.random() * 0.025,
      depth: Math.random() * 0.6 + 0.2,
    }));
  }

  let scrollY = 0;
  addEventListener("scroll", () => (scrollY = window.scrollY), { passive: true });

  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (const st of stars) {
      st.t += st.s;
      const a = 0.45 + Math.sin(st.t) * 0.45;
      let y = (st.y - scrollY * st.depth * 0.3 * dpr) % h;
      if (y < 0) y += h;
      ctx.globalAlpha = a;
      ctx.fillStyle = st.c;
      ctx.beginPath();
      ctx.arc(st.x, y, st.r, 0, Math.PI * 2);
      ctx.fill();
      if (st.r > 1.4 * dpr && a > 0.8) {
        ctx.globalAlpha = a * 0.35;
        ctx.fillRect(st.x - st.r * 4, y - 0.5 * dpr, st.r * 8, 1 * dpr);
        ctx.fillRect(st.x - 0.5 * dpr, y - st.r * 4, 1 * dpr, st.r * 8);
      }
    }

    // occasional shooting star
    if (!shooting && Math.random() < 0.004) {
      shooting = { x: Math.random() * w * 0.8, y: Math.random() * h * 0.4, vx: (6 + Math.random() * 6) * dpr, vy: (2 + Math.random() * 3) * dpr, life: 1 };
    }
    if (shooting) {
      const s = shooting;
      const grad = ctx.createLinearGradient(s.x, s.y, s.x - s.vx * 12, s.y - s.vy * 12);
      grad.addColorStop(0, "rgba(200,240,255,1)");
      grad.addColorStop(1, "rgba(200,240,255,0)");
      ctx.globalAlpha = s.life;
      ctx.strokeStyle = grad;
      ctx.lineWidth = 2 * dpr;
      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      ctx.lineTo(s.x - s.vx * 12, s.y - s.vy * 12);
      ctx.stroke();
      s.x += s.vx; s.y += s.vy; s.life -= 0.012;
      if (s.life <= 0 || s.x > w || s.y > h) shooting = null;
    }
    ctx.globalAlpha = 1;
    if (!reduceMotion) requestAnimationFrame(draw);
  }

  resize();
  addEventListener("resize", resize);
  draw();
})();

/* ---------- scroll reveal ---------- */
(() => {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) return els.forEach((e) => e.classList.add("in"));
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }),
    { threshold: 0.15 }
  );
  els.forEach((e) => io.observe(e));
})();

/* ---------- hero tilt ---------- */
(() => {
  const art = document.getElementById("heroArt");
  if (!art || reduceMotion || matchMedia("(hover: none)").matches) return;
  addEventListener("mousemove", (e) => {
    const x = e.clientX / innerWidth - 0.5;
    const y = e.clientY / innerHeight - 0.5;
    art.style.transform = `translate(${x * -18}px, ${y * -18}px) rotateX(${y * 6}deg) rotateY(${x * -6}deg)`;
  });
})();

/* ---------- Schrödinger's box ---------- */
(() => {
  const btn = document.getElementById("observeBtn");
  const box = document.getElementById("qbox");
  const val = document.getElementById("resultValue");
  const desc = document.getElementById("resultDesc");
  const count = document.getElementById("obsCount");
  const q = box.querySelector(".qbox__q");

  const outcomes = [
    ["ALIVE & BULLISH", "The cat is alive, awake and staring at the chart.", "↑"],
    ["SENT TO ORBIT", "The cat has left the solar system. Please hold.", "🚀"],
    ["NAPPING", "Even quantum cats sleep 18 hours a day. Try again.", "z"],
    ["ENTANGLED", "Your wallet and the cat now share a fate.", "⊗"],
    ["GREEN IN 11D", "A green candle was detected in all eleven dimensions.", "▲"],
    ["PURRING", "Steady purr at 432 Hz. Vibes are stable.", "♥"],
    ["IT LOOKED BACK", "You observed the cat. The cat observed you back.", "◉"],
    ["TUNNELING", "The cat just passed straight through resistance.", "⇝"],
    ["STILL BOTH", "The cat refuses to choose. Classic.", "?"],
  ];
  let n = 0, last = -1, busy = false;

  const scramble = ["|ψ⟩", "ALIVE", "DEAD", "PUMP", "DUMP", "BOTH", "NEITHER", "|0⟩+|1⟩"];

  btn.addEventListener("click", () => {
    if (busy) return;
    busy = true;
    btn.disabled = true;
    box.classList.remove("open");
    box.classList.add("shake");
    q.textContent = "?";
    val.classList.add("flicker");
    desc.textContent = "Collapsing the wave function...";

    let ticks = 0;
    const iv = setInterval(() => {
      val.textContent = scramble[(Math.random() * scramble.length) | 0];
      if (++ticks > 12) {
        clearInterval(iv);
        let i;
        do { i = (Math.random() * outcomes.length) | 0; } while (i === last);
        last = i;
        const [title, text, sym] = outcomes[i];
        box.classList.remove("shake");
        box.classList.add("open");
        q.textContent = sym;
        val.classList.remove("flicker");
        val.textContent = title;
        desc.textContent = text;
        count.textContent = ++n;
        btn.textContent = "Close & observe again";
        btn.disabled = false;
        busy = false;
      }
    }, 80);
  });
})();
