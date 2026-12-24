(() => {

  function initNavbar() {

    // CSS
    const style = document.createElement('style');

    style.textContent = `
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
        <svg class="icon-line" viewBox="0 0 1000 1000" fill="none"> <path d=" M 500 105 C 470 105, 445 118, 420 138 L 180 330 C 145 358, 125 390, 125 435 L 125 735 C 125 805, 170 850, 240 850 L 760 850 C 830 850, 875 805, 875 735 L 875 435 C 875 390, 855 358, 820 330 L 580 138 C 555 118, 530 105, 500 105 Z"
           stroke-width="90"/>
           <path d="M 390 710 H 610"
           stroke-width="90"/>
        </svg>
        <svg class="icon-fill" viewBox="25 25 950 950" fill="none"> <path d="M 500 105 C 470 105 445 118 420 138 L 180 330 C 145 358 125 390 125 435 L 125 735 C 125 805 170 850 240 850 L 760 850 C 830 850 875 805 875 735 L 875 435 C 875 390 855 358 820 330 L 580 138 C 555 118 530 105 500 105 Z M 500 185 C 512 185 524 190 536 200 L 776 392 C 790 404 795 416 795 435 L 795 735 C 795 761 786 770 760 770 L 240 770 C 214 770 205 761 205 735 L 205 435 C 205 416 210 404 224 392 L 464 200 C 476 190 488 185 500 185 Z"
           stroke-width="20"/>
           <rect x="390" y="650" width="220" height="60" rx="40"
           stroke-width="20"/>
        </svg>
        </button>
      <button class="nav-btn" aria-label="Search">
        <svg class="icon-line"viewBox="0 0 100 100"><circle cx="43" cy="43" r="30" fill="none" stroke-width="8"/><line x1="68" y1="68" x2="83" y2="83" stroke-width="8" stroke-linecap="round"/></svg>
        <svg class="icon-fill" viewBox="0 0 100 100"><circle cx="43" cy="43" r="30" fill="none" stroke-width="11"/><line x1="68" y1="68" x2="83" y2="83" stroke-width="11" stroke-linecap="round"/></svg>
      </button>
      <button class="nav-btn" aria-label="Cart">
        <svg class="icon-line" width="370" height="325" viewBox="0 0 370 325">
          <g fill="none" stroke-width="30" stroke-linecap="round" stroke-linejoin="miter">
             <path d=" M 47.5 43 H 72 C 88 43, 96 52, 100 68 L 134 205 C 138 221, 151 232, 168 232 H 285 C 302 232, 313 222, 317 205 L 340 102.5 H 161"/>
          </g>
          <g fill="currentColor">
             <circle cx="180.5" cy="276" r="20"/>
             <circle cx="268" cy="276" r="20"/>
          </g>
         </svg>
         <svg class="icon-fill" width="370" height="325" viewBox="0 0 370 325">
           <g fill="none" stroke-width="35" stroke-linecap="round" stroke-linejoin="miter">
              <path d=" M 47.5 43 H 72 C 88 43, 96 52, 100 68 L 134 205 C 138 221, 151 232, 168 232 H 285 C 302 232, 313 222, 317 205 L 340 102.5 H 161"/>
           </g>
           <g fill="currentColor">
              <circle cx="180.5" cy="276" r="25"/>
              <circle cx="268" cy="276" r="25"/>
           </g>
         </svg>
      </button>
      <button class="nav-btn" aria-label="Profile">
        <svg class="icon-line" viewBox="0 0 512 512"  fill="none"> <circle cx="256" cy="145" r="92" stroke-width="40"/> <path d="M80 432 V390 C80 330 125 282 186 282 C211 282 229 300 256 300 C283 300 301 282 326 282 C387 282 432 330 432 390 V432 Z" stroke-width="40" stroke-linecap="round" stroke-linejoin="round"/></svg>
        <svg class="icon-fill" viewBox="0 0 550 550">
          <path d=" M 256 34 A 126 126 0 1 0 256 286 A 126 126 0 1 0 256 34 Z M 256 80 A 80 80 0 1 1 256 240 A 80 80 0 1 1 256 80 Z"/>
          <path d=" M 95 490 C 62 490 42 468 42 435 L 42 411 C 42 329 107 273 181 286 C 207 291 228 304 256 304 C 284 304 305 291 331 286 C 405 273 470 329 470 411 L 470 435 C 470 468 450 490 417 490 Z M 88 444 L 424 444 L 424 411 C 424 354 379 321 338 332 C 309 340 287 350 256 350 C 225 350 203 340 174 332 C 133 321 88 354 88 411 Z"/>
        </svg>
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
