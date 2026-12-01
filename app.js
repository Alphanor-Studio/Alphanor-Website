// Alphanor Studio — Luminous Interactions, Couplet Switcher, Tactile Die & Scroll Reveal
(function () {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const glow = document.getElementById('cursorGlow');
  const navbar = document.getElementById('navbar');

  // Sticky navbar elevation on scroll
  if (navbar) {
    const onScroll = () => {
      navbar.classList.toggle('is-scrolled', window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Cursor spotlight
  if (!prefersReduced && glow) {
    window.addEventListener(
      'pointermove',
      (e) => {
        glow.style.setProperty('--mx', `${e.clientX}px`);
        glow.style.setProperty('--my', `${e.clientY}px`);
      },
      { passive: true }
    );
  }

  // Interactive Alfaz Couplet Switcher
  const couplets = [
    {
      text: '“Hazaaron khwahishen aisi<br />ke har khwahish pe dam nikle”',
      author: '— Mirza Ghalib'
    },
    {
      text: '“What you seek is seeking you,<br />beyond the noise of the world”',
      author: '— Jalaluddin Rumi'
    },
    {
      text: '“Dushmani jam kar karo,<br />lekin yeh gunjaaish rahe”',
      author: '— Bashir Badr'
    }
  ];
  let coupletIdx = 0;
  const cycleBtn = document.getElementById('cycleCouplet');
  const coupletText = document.getElementById('coupletText');
  const coupletAuthor = document.getElementById('coupletAuthor');

  if (cycleBtn && coupletText && coupletAuthor) {
    cycleBtn.addEventListener('click', () => {
      coupletIdx = (coupletIdx + 1) % couplets.length;
      coupletText.style.opacity = '0';
      setTimeout(() => {
        coupletText.innerHTML = couplets[coupletIdx].text;
        coupletAuthor.textContent = couplets[coupletIdx].author;
        coupletText.style.opacity = '1';
      }, 160);
    });
  }

  // Interactive Ludo Clans Tactile Die
  const pipLayouts = {
    1: [[22, 22, true]],
    2: [[14, 14, false], [30, 30, false]],
    3: [[14, 14, false], [22, 22, true], [30, 30, false]],
    4: [[14, 14, false], [30, 14, false], [14, 30, false], [30, 30, false]],
    5: [[14, 14, false], [30, 14, false], [22, 22, true], [14, 30, false], [30, 30, false]],
    6: [[14, 13, false], [30, 13, false], [14, 22, true], [30, 22, true], [14, 31, false], [30, 31, false]]
  };
  let currentFace = 5;
  const rollBtn = document.getElementById('rollDice');
  const dicePips = document.getElementById('dicePips');

  if (rollBtn && dicePips) {
    rollBtn.addEventListener('click', () => {
      let nextFace = Math.floor(Math.random() * 6) + 1;
      if (nextFace === currentFace) nextFace = (nextFace % 6) + 1;
      currentFace = nextFace;

      rollBtn.classList.add('is-rolling');
      setTimeout(() => {
        dicePips.innerHTML = pipLayouts[currentFace]
          .map(
            ([cx, cy, gold]) =>
              `<circle cx="${cx}" cy="${cy}" r="2.6" fill="${gold ? '#B47B2B' : '#161412'}"/>`
          )
          .join('');
        rollBtn.classList.remove('is-rolling');
      }, 170);
    });
  }

  // Subtle 3D perspective tilt on cards
  if (!prefersReduced) {
    document.querySelectorAll('[data-tilt]').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-y * 3.2).toFixed(2)}deg) rotateY(${(x * 3.2).toFixed(2)}deg) translateY(-3px)`;
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });
  }

  // Scroll Reveal Observer
  const reveals = document.querySelectorAll('.reveal');
  if (prefersReduced || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  reveals.forEach((el) => observer.observe(el));
})();
