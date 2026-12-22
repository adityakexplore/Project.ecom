const style = document.createElement("style");
style.textContent = `
.navbar { position: fixed; bottom: 5px; left: 50%; transform: translateX(-50%); width: 90%; border-radius: 20px; opacity: .8; background: #1c1c1e; display: flex; justify-content: space-around; align-items: center; padding: 8px; }
.nav-btn { display: flex; justify-content: center; align-items: center; padding: 8px 20px; border: none; background: transparent; cursor: pointer; position: relative; z-index: 1; }
.droplet { position: absolute; top: 0; left: 0; background: #3a3a3e; border-radius: 18px; pointer-events: none; }
.nav-btn img { width: 22px; height: 22px; pointer-events: none; }
.nav-btn .icon-fill, .nav-btn.active .icon-line { display: none; }
.nav-btn.active .icon-fill { display: block; }
`;
document.head.appendChild(style);

const tabs = ["home", "search", "cart", "profile"];
const buttons = tabs.map((t, i) => `
  <button class="nav-btn ${i === 0 ? "active" : ""}" aria-label="${t}">
    <img class="icon-line" src="icon-svg/${t}-default.svg" alt="">
    <img class="icon-fill" src="icon-svg/${t}-active.svg" alt="">
  </button>`).join("");

document.body.insertAdjacentHTML("afterbegin",
  `<nav class="navbar"><span class="droplet"></span>${buttons}</nav>`);

const nav = document.querySelector(".navbar");
const droplet = nav.querySelector(".droplet");
const btns = nav.querySelectorAll(".nav-btn");

function place(btn) {
  droplet.style.width = btn.offsetWidth + "px";
  droplet.style.height = btn.offsetHeight + "px";
  droplet.style.transform = `translate(${btn.offsetLeft}px, ${btn.offsetTop}px)`;
}

function moveDroplet(btn) {
  const y = btn.offsetTop;
  const to = btn.offsetLeft;
  const from = droplet.offsetLeft + new DOMMatrix(getComputedStyle(droplet).transform).m41;
  const dir = Math.sign(to - from) || 1;
  droplet.getAnimations().forEach(a => a.cancel());
  place(btn);
  droplet.animate([
    { transform: `translate(${from}px, ${y}px) scaleX(1)`, easing: "cubic-bezier(.3,.6,.3,1)" },
    { transform: `translate(${to + dir * 9}px, ${y}px) scaleX(1.08)`, offset: .62, easing: "cubic-bezier(.45,0,.3,1)" },
    { transform: `translate(${to}px, ${y}px) scaleX(1)` }
  ], { duration: 520 });
}

btns.forEach(b => b.addEventListener("click", () => {
  if (b.classList.contains("active")) return;
  btns.forEach(x => x.classList.remove("active"));
  b.classList.add("active");
  moveDroplet(b);
}));

const current = () => nav.querySelector(".nav-btn.active");
place(current());
window.addEventListener("resize", () => place(current()));
