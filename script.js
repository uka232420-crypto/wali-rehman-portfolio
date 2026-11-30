// ======================================================
// Wali Rehman Portfolio - Mouse Transitions & Interactivity
// ======================================================

const WHATSAPP_NUMBER = "9233355906420";
const DISPLAY_PHONE = "033355906420";

// Year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Mobile navigation toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Sticky navbar elevation on scroll
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 20);
});

// ------------------------------------------------------
// 1. Custom Cursor + Ambient Mouse Spotlight + Parallax
// ------------------------------------------------------
const cursorDot = document.getElementById("cursorDot");
const cursorRing = document.getElementById("cursorRing");
const isFinePointer = window.matchMedia("(pointer: fine)").matches;

let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;
let ringX = mouseX;
let ringY = mouseY;

window.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;

  // Update global CSS spotlight position
  document.documentElement.style.setProperty("--mouse-x", `${mouseX}px`);
  document.documentElement.style.setProperty("--mouse-y", `${mouseY}px`);

  if (isFinePointer && cursorDot) {
    cursorDot.style.transform = `translate3d(${mouseX - 4}px, ${mouseY - 4}px, 0)`;
  }

  // Smooth parallax items reacting to cursor offset from viewport center
  const normX = (mouseX / window.innerWidth - 0.5) * 2;
  const normY = (mouseY / window.innerHeight - 0.5) * 2;

  document.querySelectorAll(".parallax-item").forEach((el) => {
    const depth = Number(el.dataset.depth || 12);
    const tx = normX * depth;
    const ty = normY * depth;
    const baseZ = el.classList.contains("float-badge") ? "translateZ(35px)" : "";
    el.style.transform = `${baseZ} translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0)`;
  });
});

// Smooth spring-lag animation loop for the outer cursor ring
function animateCursorRing() {
  if (isFinePointer && cursorRing) {
    ringX += (mouseX - ringX) * 0.16;
    ringY += (mouseY - ringY) * 0.16;
    const offset = cursorRing.classList.contains("active") ? 29 : 19;
    cursorRing.style.transform = `translate3d(${ringX - offset}px, ${ringY - offset}px, 0)`;
  }
  requestAnimationFrame(animateCursorRing);
}
animateCursorRing();

// Cursor hover expansion on interactive elements
const interactiveEls = document.querySelectorAll("a, button, input, select, textarea, .tilt-card");
interactiveEls.forEach((el) => {
  el.addEventListener("mouseenter", () => {
    cursorRing?.classList.add("active");
    cursorDot?.classList.add("active");
  });
  el.addEventListener("mouseleave", () => {
    cursorRing?.classList.remove("active");
    cursorDot?.classList.remove("active");
  });
});

// ------------------------------------------------------
// 2. 3D Perspective Tilt + Dynamic Glare on Cards
// ------------------------------------------------------
document.querySelectorAll(".tilt-card").forEach((card) => {
  const maxTilt = Number(card.dataset.tiltMax || 10);

  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const percentX = x / rect.width;
    const percentY = y / rect.height;

    const rotateY = (percentX - 0.5) * (maxTilt * 2);
    const rotateX = (0.5 - percentY) * (maxTilt * 2);

    card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`;
    card.style.setProperty("--glare-x", `${(percentX * 100).toFixed(1)}%`);
    card.style.setProperty("--glare-y", `${(percentY * 100).toFixed(1)}%`);
    card.style.setProperty("--card-x", `${x.toFixed(1)}px`);
    card.style.setProperty("--card-y", `${y.toFixed(1)}px`);
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
  });
});

// Track mouse position inside spotlight cards (including non-tilting ones)
document.querySelectorAll(".spotlight-card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--card-x", `${(e.clientX - rect.left).toFixed(1)}px`);
    card.style.setProperty("--card-y", `${(e.clientY - rect.top).toFixed(1)}px`);
  });
});

// ------------------------------------------------------
// 3. Magnetic Buttons Following Mouse
// ------------------------------------------------------
document.querySelectorAll(".magnetic").forEach((btn) => {
  const strength = Number(btn.dataset.strength || 20);

  btn.addEventListener("mousemove", (e) => {
    const rect = btn.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;

    btn.style.transform = `translate3d(${(relX * strength).toFixed(1)}px, ${(relY * strength).toFixed(1)}px, 0)`;
  });

  btn.addEventListener("mouseleave", () => {
    btn.style.transform = "translate3d(0, 0, 0)";
  });
});

// ------------------------------------------------------
// 4. Interactive Particle Mesh Canvas (Reacts to Mouse)
// ------------------------------------------------------
const canvas = document.getElementById("bgCanvas");
const ctx = canvas.getContext("2d");

let particles = [];
const PARTICLE_COUNT = 58;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

class Particle {
  constructor() {
    this.reset();
  }

  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.vx = (Math.random() - 0.5) * 0.45;
    this.vy = (Math.random() - 0.5) * 0.45;
    this.radius = Math.random() * 1.8 + 0.8;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;

    if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
    if (this.y < 0 || this.y > canvas.height) this.vy *= -1;

    // Gentle attraction/repulsion near mouse
    const dx = mouseX - this.x;
    const dy = mouseY - this.y;
    const dist = Math.hypot(dx, dy);
    if (dist < 150 && dist > 1) {
      this.x -= (dx / dist) * 0.65;
      this.y -= (dy / dist) * 0.65;
    }
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(56, 189, 248, 0.55)";
    ctx.fill();
  }
}

for (let i = 0; i < PARTICLE_COUNT; i++) {
  particles.push(new Particle());
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let i = 0; i < particles.length; i++) {
    const p1 = particles[i];
    p1.update();
    p1.draw();

    // Connect nearby particles
    for (let j = i + 1; j < particles.length; j++) {
      const p2 = particles[j];
      const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
      if (dist < 130) {
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.strokeStyle = `rgba(139, 92, 246, ${(1 - dist / 130) * 0.22})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }

    // Connect particle to mouse cursor
    const mouseDist = Math.hypot(p1.x - mouseX, p1.y - mouseY);
    if (mouseDist < 170) {
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(mouseX, mouseY);
      ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - mouseDist / 170) * 0.35})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  }

  requestAnimationFrame(animateParticles);
}
animateParticles();

// ------------------------------------------------------
// 5. Scroll Reveal & Skill Bar Animation
// ------------------------------------------------------
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");

        // Trigger skill bar fill if inside skills section
        entry.target.querySelectorAll(".skill-fill").forEach((bar) => {
          bar.style.width = bar.dataset.width || "0%";
        });
      }
    });
  },
  { threshold: 0.16 }
);

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// ------------------------------------------------------
// 6. Copy Phone Number & WhatsApp Form Handler
// ------------------------------------------------------
const copyPhoneBtn = document.getElementById("copyPhoneBtn");
const toast = document.getElementById("toast");

if (copyPhoneBtn && toast) {
  copyPhoneBtn.addEventListener("click", async () => {
    const phone = copyPhoneBtn.dataset.phone || DISPLAY_PHONE;
    try {
      await navigator.clipboard.writeText(phone);
      toast.textContent = `Number copied: ${phone}`;
    } catch {
      toast.textContent = `Contact number: ${phone}`;
    }
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2600);
  });
}

const waForm = document.getElementById("waForm");
if (waForm) {
  waForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("visitorName").value.trim();
    const topic = document.getElementById("visitorTopic").value;
    const message = document.getElementById("visitorMessage").value.trim();

    const text = `Assalam o Alaikum Wali Rehman,%0A%0A*Name:* ${encodeURIComponent(name)}%0A*Topic:* ${encodeURIComponent(topic)}%0A*Message:* ${encodeURIComponent(message)}`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });
}
