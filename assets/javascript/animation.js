// ===== CONNECTOR LINES =====
// Draws dashed lines from each icon to the center browser card

function drawConnectors() {
  const section = document.querySelector(".tech-section");
  const card = document.querySelector(".browser-card");
  const icons = document.querySelectorAll(".icon-badge");
  const svg = document.querySelector(".connector-lines");
  const lines = document.querySelectorAll(".conn-line");

  if (!section || !card || !svg) return;

  const sRect = section.getBoundingClientRect();
  const cRect = card.getBoundingClientRect();

  // Center of the browser card (relative to section)
  const cx = cRect.left - sRect.left + cRect.width / 2;
  const cy = cRect.top - sRect.top + cRect.height / 2;

  icons.forEach((icon, i) => {
    const iRect = icon.getBoundingClientRect();
    const ix = iRect.left - sRect.left + iRect.width / 2;
    const iy = iRect.top - sRect.top + iRect.height / 2;

    const line = lines[i];
    if (!line) return;

    line.setAttribute("x1", ix);
    line.setAttribute("y1", iy);
    line.setAttribute("x2", cx);
    line.setAttribute("y2", cy);
  });
}

// Run on load + resize
window.addEventListener("load", () => {
  setTimeout(drawConnectors, 400); // slight delay to let CSS place icons
});
window.addEventListener("resize", drawConnectors);

// ===== SUBTLE PARALLAX ON MOUSE MOVE =====
const section = document.querySelector(".tech-section");

document.addEventListener("mousemove", (e) => {
  if (!section) return;
  const rect = section.getBoundingClientRect();
  const mouseX = e.clientX - rect.left - rect.width / 2;
  const mouseY = e.clientY - rect.top - rect.height / 2;

  const icons = document.querySelectorAll(".icon-badge");
  icons.forEach((icon, i) => {
    const depth = 0.012 + i * 0.003;
    const moveX = mouseX * depth;
    const moveY = mouseY * depth;

    // Add to existing animation via CSS custom property
    icon.style.setProperty("--mx", `${moveX}px`);
    icon.style.setProperty("--my", `${moveY}px`);
  });

  // Card slight tilt
  const card = document.querySelector(".browser-card");
  if (card) {
    const tiltX = (mouseY / rect.height) * 4;
    const tiltY = -(mouseX / rect.width) * 4;
    card.style.transform = `perspective(600px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(0px)`;
  }
});

document.addEventListener("mouseleave", () => {
  const card = document.querySelector(".browser-card");
  if (card) card.style.transform = "";
});

// ===== TOOLTIP ON HOVER =====
const badges = document.querySelectorAll(".icon-badge");

const tooltips = {
  0: "Markup Language",
  1: "Stylesheet Language",
  2: "Programming Language",
  3: "UI Library",
  4: "Utility-first CSS",
  5: "Version Control",
};

badges.forEach((badge, i) => {
  badge.setAttribute("title", tooltips[i] ?? "");
});

// ===== REDRAW LINES ON ANIMATION FRAME (keeps them synced) =====
let lastDraw = 0;
function animLoop(ts) {
  if (ts - lastDraw > 300) {
    drawConnectors();
    lastDraw = ts;
  }
  requestAnimationFrame(animLoop);
}
requestAnimationFrame(animLoop);
