(() => {

  function initNavbar() {

    // CSS
    const style = document.createElement('style');

    style.textContent = `
      * { margin: 0; padding: 0; box-sizing: border-box; }
      body { background: #000; }
      .navbar { position: fixed; bottom: 5px; left: 50%; transform: translateX(-50%); width: 90%; border-radius: 20px; opacity: 80%; border: none; background: #1c1c1e; display: flex; justify-content: space-around; align-items: center; padding: 8px; }
      .nav-btn {
        display: flex;
        justify-content: center;
        align-items: center;
        padding: 8px 20px;
        margin: 0;
        border: none;
        outline: none;
        background: transparent;
        color: #8e8e93;
        cursor: pointer;
        position: relative;
        z-index: 1;
        transition: color .25s;
      }

      /* sliding droplet */
      .droplet {
        position: absolute;
        top: 0;
        left: 0;
        width: 0;
        height: 0;
        background: #3a3a3e;
        border-radius: 18px;
        z-index: 0;
        pointer-events: none;
      }

      .nav-btn svg {
        width: 22px;
        height: 22px;
        fill: none;
        stroke: currentColor;
        stroke-width: 2;
        stroke-linecap: round;
        stroke-linejoin: round;
      }
      .nav-btn .icon-fill {
        display: none;
        fill: currentColor;
      }
      .nav-btn.active .icon-line {
        display: none;
      }
      .nav-btn.active .icon-fill {
        display: block;
      }
      .nav-btn.active { color: #fff; }
      .nav-btn:focus-visible { color: #fff; }
    `;

    document.head.appendChild(style);


    // HTML Elements
    const navbar = document.createElement('nav');
    navbar.className = 'navbar';

    navbar.innerHTML = `
      <span class="droplet"></span>

      <button class="nav-btn active" aria-label="Home">
        <object class="icon-line" type="image/svg+xml" data="icon-svg/home-default.svg"></object>

        <embed class="icon-fill" src="icon-svg/home-active.svg" type="image/svg+xml">
      </button>

      <button class="nav-btn" aria-label="Search">
        <embed class="icon-line" src="icon-svg/search-default.svg" type="image/svg+xml">
        <embed class="icon-fill" src="icon-svg/search-active.svg" type="image/svg+xml">
      </button>

      <button class="nav-btn" aria-label="Cart">
        <embed class="icon-line" src="icon-svg/cart-default.svg" type="image/svg+xml">
        <embed class="icon-fill" src="icon-svg/cart-active.svg" type="image/svg+xml">
      </button>

      <button class="nav-btn" aria-label="Profile">
        <embed class="icon-line" src="icon-svg/profile-default.svg" type="image/svg+xml">
        <embed class="icon-fill" src="icon-svg/profile-active.svg" type="image/svg+xml">
      </button>
    `;

    document.body.appendChild(navbar);


    // JavaScript Animation
    const nav = navbar;
    const droplet = nav.querySelector('.droplet');
    const btns = nav.querySelectorAll('.nav-btn');

    const OVERSHOOT = 9;
    const DURATION = 520;

    function place(btn) {
      droplet.style.width = btn.offsetWidth + 'px';
      droplet.style.height = btn.offsetHeight + 'px';
      droplet.style.transform = `translate(${btn.offsetLeft}px, ${btn.offsetTop}px)`;
    }

    function moveDroplet(btn) {
      const y = btn.offsetTop;
      const to = btn.offsetLeft;

      const from =
        droplet.getBoundingClientRect().left -
        nav.getBoundingClientRect().left;

      const dir = Math.sign(to - from) || 1;

      droplet.getAnimations().forEach(a => a.cancel());

      place(btn);

      droplet.animate([
        {
          transform: `translate(${from}px, ${y}px) scaleX(1)`,
          easing: 'cubic-bezier(.3, .6, .3, 1)'
        },
        {
          transform: `translate(${to + dir * OVERSHOOT}px, ${y}px) scaleX(1.08)`,
          offset: .62,
          easing: 'cubic-bezier(.45, 0, .3, 1)'
        },
        {
          transform: `translate(${to}px, ${y}px) scaleX(1)`
        }
      ], {
        duration: DURATION
      });
    }

    btns.forEach(b => b.addEventListener('click', () => {

      if (b.classList.contains('active')) return;

      btns.forEach(x => x.classList.remove('active'));

      b.classList.add('active');

      moveDroplet(b);

    }));

    const current = () => nav.querySelector('.nav-btn.active');

    place(current());

    window.addEventListener('resize', () => place(current()));

  }


  // Automatically run when HTML is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initNavbar, { once: true });
  } else {
    initNavbar();
  }

})();
