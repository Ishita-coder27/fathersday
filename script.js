/* =============================================
   FATHER'S DAY — MAGICAL FLOWER GARDEN (PREMIUM EDITION)
   script.js — Enhanced with advanced animations, particles, and interactions
   ============================================= */

/* ---- DATA ---- */
const memories = [
  {
    photo: 'photo1.jpeg',
    gradient: 'linear-gradient(135deg, #FFB7C5 0%, #C8A2C8 100%)',
    emoji: '🌸',
    message: "Papa, No matter how old I grow, a part of me will always remain that little girl who felt safest holding your hand. Thank you for always being there and supporting me. I am so lucky to call you my father. Love you always ❤️"
  },
  {
    photo: 'photo2.jpeg',
    gradient: 'linear-gradient(135deg, #C8A2C8 0%, #87CEEB 100%)',
    emoji: '💜',
    message: "Papa, Thank you for every sacrifice you made that I never noticed at the time. The older I grow, the more I understand how much love is hidden in everything you do. Thank you for being my strongest support system. ❤️"
  },
  {
    photo: 'photo3.jpeg',
    gradient: 'linear-gradient(135deg, #87CEEB 0%, #b2e0f7 100%)',
    emoji: '🌼',
    message: "Papa, Some of my happiest memories have one thing in common — you are in them. Thank you for filling my life with moments I will cherish forever. Love, SEJAL ❤️"
  },
  {
    photo: 'photo4.jpeg',
    gradient: 'linear-gradient(135deg, #FFFACD 0%, #FFB7C5 100%)',
    emoji: '⭐',
    message: "Papa, Thank you for believing in me during the moments when I struggled to believe in myself. Your faith in me has always given me strength. ❤️"
  },
  {
    photo: 'photo5.jpeg',
    gradient: 'linear-gradient(135deg, #FFB7C5 0%, #FFFACD 100%)',
    emoji: '🌺',
    message: "Papa, You have always been my protector, my guide, and one of the greatest role models in my life. Thank you for making me feel safe and loved. ❤️"
  },
  {
    photo: 'photo6.jpeg',
    gradient: 'linear-gradient(135deg, #e0c3fc 0%, #FFB7C5 100%)',
    emoji: '💖',
    message: "Papa, One of the things I am most proud of is being your daughter. Thank you for being the wonderful person that you are. Love you forever ❤️"
  }
];

const poem =
`Dear Papa,

If I could gather every flower in the world,
it still wouldn't be enough to thank you.

For every silent sacrifice,
for every lesson,
for every time you stood beside me,
and for every dream you helped me believe in.

You have been my strength when I felt weak,
my guide when I felt lost,
and my biggest blessing in every chapter of life.

No matter where life takes me,
I will always carry your love with me.

Thank you for being the kind of father
that makes gratitude feel too small a word.

I am proud to be your daughter,
and I am endlessly grateful to have you as my Papa.

Happy Father's Day ❤️

With all my love,
SEJAL`;

/* ---- STATE ---- */
const openedBuds = new Set();
let heroClicked = false;

/* =============================================
   INIT — runs on DOM ready
   ============================================= */
document.addEventListener('DOMContentLoaded', () => {
  spawnBackgroundElements();
  spawnAmbientSparkles();
  spawnButterflies();
  attachFlowerClick();
  addMouseSparkleTrail();
});

/* =============================================
   AMBIENT SPARKLE SYSTEM
   ============================================= */
function spawnAmbientSparkles() {
  const ambientLayer = document.getElementById('ambientSparkles');
  if (!ambientLayer) return;

  const sparkleChars = ['✨', '💫', '⭐', '🌟'];
  for (let i = 0; i < 40; i++) {
    const el = document.createElement('div');
    el.className = 'ambient-sparkle';
    el.textContent = sparkleChars[i % sparkleChars.length];
    el.style.cssText = `
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      font-size: ${0.5 + Math.random() * 0.8}rem;
      animation-duration: ${2 + Math.random() * 3}s;
      animation-delay: ${Math.random() * 5}s;
      animation-iteration-count: infinite;
    `;
    ambientLayer.appendChild(el);
  }
}

function createParticle(x, y, type = 'sparkle') {
  const particles = {
    sparkle: ['✨', '💫', '⭐', '🌟'],
    petal: ['🌸', '🌺', '🌼'],
    heart: ['❤️', '💕', '💖', '🩷']
  };

  const chars = particles[type] || particles.sparkle;
  const char = chars[Math.floor(Math.random() * chars.length)];

  const el = document.createElement('div');
  el.className = 'trail-sparkle';
  el.textContent = char;
  el.style.cssText = `
    left: ${x}px;
    top: ${y}px;
    font-size: ${0.8 + Math.random() * 0.6}rem;
  `;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 800);
}

/* =============================================
   MOUSE SPARKLE TRAIL
   ============================================= */
function addMouseSparkleTrail() {
  let lastSparkleTime = 0;
  document.addEventListener('mousemove', (e) => {
    const now = Date.now();
    if (now - lastSparkleTime > 30) {
      if (Math.random() > 0.6) {
        createParticle(e.clientX, e.clientY, 'sparkle');
      }
      lastSparkleTime = now;
    }
  });
}

/* =============================================
   BACKGROUND AMBIENT ELEMENTS
   ============================================= */
function spawnBackgroundElements() {
  const layer = document.getElementById('bgLayer');
  if (!layer) return;

  /* Hearts - increased to 35+ */
  const heartChars = ['❤️', '🩷', '💕', '💗', '💖'];
  for (let i = 0; i < 35; i++) {
    const el = document.createElement('div');
    el.className = 'bg-heart';
    el.textContent = heartChars[i % heartChars.length];
    el.style.cssText = `
      left: ${Math.random() * 95}%;
      bottom: ${Math.random() * 20}%;
      font-size: ${0.7 + Math.random() * 1.5}rem;
      animation-duration: ${7 + Math.random() * 12}s;
      animation-delay: ${Math.random() * 10}s;
    `;
    layer.appendChild(el);
  }

  /* Sparkles - increased to 35+ */
  const sparkleChars = ['✨', '⭐', '🌟', '💫', '✨'];
  for (let i = 0; i < 35; i++) {
    const el = document.createElement('div');
    el.className = 'bg-sparkle';
    el.textContent = sparkleChars[i % sparkleChars.length];
    el.style.cssText = `
      left: ${Math.random() * 98}%;
      top: ${Math.random() * 90}%;
      font-size: ${0.6 + Math.random() * 1.1}rem;
      animation-duration: ${1.8 + Math.random() * 3}s;
      animation-delay: ${Math.random() * 4}s;
    `;
    layer.appendChild(el);
  }
}

function spawnButterflies() {
  const layer = document.getElementById('bgLayer');
  if (!layer) return;
  const colors = [
    ['#FFB7C5','#ff85a1'],
    ['#C8A2C8','#a37ab3'],
    ['#87CEEB','#5badd6'],
    ['#ffd6e7','#ffaed0'],
    ['#b565c8','#9b4db5']
  ];

  for (let i = 0; i < 8; i++) {
    const c = colors[i % colors.length];
    const wrap = document.createElement('div');
    wrap.className = 'butterfly';
    wrap.style.cssText = `
      left: ${-60 + Math.random() * 25}%;
      top: ${5 + Math.random() * 75}%;
      animation-duration: ${16 + Math.random() * 20}s;
      animation-delay: ${Math.random() * 14}s;
    `;
    wrap.innerHTML = `
      <svg viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg" width="36" height="28">
        <defs>
          <filter id="butterflyGlow${i}">
            <feGaussianBlur stdDeviation="0.5" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        <g class="butterfly-wing" filter="url(#butterflyGlow${i})">
          <ellipse cx="9" cy="12" rx="9" ry="12" fill="${c[0]}" opacity="0.9" transform="rotate(-20,9,12)"/>
          <ellipse cx="7" cy="18" rx="7" ry="7"  fill="${c[1]}" opacity="0.75"  transform="rotate(15,7,18)"/>
          <ellipse cx="10" cy="8" rx="4" ry="6" fill="rgba(255,255,255,0.4)" opacity="0.6"/>
        </g>
        <g class="butterfly-wing" style="transform:scaleX(-1);transform-origin:18px 14px" filter="url(#butterflyGlow${i})">
          <ellipse cx="9" cy="12" rx="9" ry="12" fill="${c[0]}" opacity="0.9" transform="rotate(-20,9,12)"/>
          <ellipse cx="7" cy="18" rx="7" ry="7"  fill="${c[1]}" opacity="0.75"  transform="rotate(15,7,18)"/>
          <ellipse cx="10" cy="8" rx="4" ry="6" fill="rgba(255,255,255,0.4)" opacity="0.6"/>
        </g>
        <ellipse cx="18" cy="14" rx="2.5" ry="7" fill="#3a2a4a" opacity="0.7"/>
        <circle cx="18" cy="10" r="1.5" fill="#6b4c6b" opacity="0.6"/>
      </svg>
    `;
    layer.appendChild(wrap);
  }
}

/* =============================================
   HERO FLOWER CLICK
   ============================================= */
function attachFlowerClick() {
  const wrap = document.getElementById('mainFlowerWrap');
  if (wrap) wrap.addEventListener('click', onHeroFlowerClick);
}

function onHeroFlowerClick() {
  if (heroClicked) return;
  heroClicked = true;

  const wrap = document.getElementById('mainFlowerWrap');
  const hint = document.getElementById('clickHint');
  const flowerEl = document.getElementById('mainFlower');

  /* Dramatic bloom animation */
  if (window.gsap) {
    /* Scale up dramatically */
    gsap.fromTo(flowerEl,
      { scale: 1 },
      { scale: 1.6, duration: 0.5, ease: 'back.out(3)',
        onComplete: () => {
          gsap.to(flowerEl, { scale: 1.15, duration: 0.6, ease: 'elastic.out(1.2)' });
        }
      }
    );

    /* Stagger-fade the petals for premium feel */
    const petalsBack = document.querySelectorAll('.petals-group-back .petal');
    gsap.fromTo(petalsBack,
      { opacity: 0.4 },
      { opacity: 0.8, duration: 0.6, stagger: 0.05, ease: 'power2.out' }
    );

    const petals = document.querySelectorAll('#petalsGroup .petal');
    gsap.fromTo(petals,
      { opacity: 0.5 },
      { opacity: 1, duration: 0.6, stagger: 0.06, ease: 'power2.out' }
    );

    const petalsFront = document.querySelectorAll('.petals-group-front .petal');
    gsap.fromTo(petalsFront,
      { opacity: 0.2 },
      { opacity: 0.8, duration: 0.7, stagger: 0.07, ease: 'power2.out' }
    );

    const veins = document.querySelector('.petal-veins');
    if (veins) {
      gsap.fromTo(veins,
        { opacity: 0.1 },
        { opacity: 0.4, duration: 0.8, ease: 'power2.out' }
      );
    }
  } else {
    flowerEl.style.transform = 'scale(1.5)';
    setTimeout(() => { flowerEl.style.transform = 'scale(1.15)'; }, 600);
  }

  /* Massive sparkle burst */
  burstSparkles(wrap, 20);

  /* Launch petal rain */
  launchFallingPetals(40);

  /* Fade out hint */
  if (hint) {
    hint.style.transition = 'opacity 0.8s';
    hint.style.opacity = '0';
    setTimeout(() => { hint.style.display = 'none'; }, 800);
  }

  /* Show hero message after short delay */
  setTimeout(() => {
    const msg = document.getElementById('heroMessage');
    if (msg) {
      msg.style.display = 'block';
      typewriterEffect('heroTitle', 'Happy Father\'s Day Papa ❤️', 75, () => {
        document.getElementById('heroTitle').classList.add('done');
        showScrollArrow();
      });
    }
  }, 1000);
}

function showScrollArrow() {
  const arrow = document.getElementById('scrollArrow');
  if (!arrow) return;
  arrow.classList.add('visible');
  arrow.addEventListener('click', () => {
    document.getElementById('garden').scrollIntoView({ behavior: 'smooth' });
  });
}

/* =============================================
   SPARKLE BURST (Enhanced)
   ============================================= */
function burstSparkles(anchorEl, count = 14) {
  const rect = anchorEl ? anchorEl.getBoundingClientRect() : { left: window.innerWidth/2, top: window.innerHeight/2, width: 200, height: 200 };
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const sparks = ['✨','💫','⭐','🌟','💥','🌸','💖','🎇'];

  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    el.className = 'sparkle-burst';
    el.textContent = sparks[Math.floor(Math.random() * sparks.length)];
    const angle = (i / count) * 360 + (Math.random() - 0.5) * 20;
    const dist = 70 + Math.random() * 100;
    const dx = Math.cos((angle * Math.PI) / 180) * dist;
    const dy = Math.sin((angle * Math.PI) / 180) * dist;
    el.style.cssText = `
      left: ${cx}px;
      top: ${cy}px;
      transform: translate(-50%, -50%);
      font-size: ${1 + Math.random() * 1}rem;
      animation-duration: ${1 + Math.random() * 0.8}s;
      animation-delay: ${Math.random() * 0.4}s;
    `;
    document.body.appendChild(el);

    if (window.gsap) {
      gsap.to(el, {
        x: dx,
        y: dy,
        duration: 1.2,
        ease: 'power2.out',
        onComplete: () => el.remove()
      });
    } else {
      setTimeout(() => el.remove(), 1800);
    }
  }
}

/* =============================================
   FALLING PETALS (Enhanced)
   ============================================= */
function launchFallingPetals(count = 30) {
  const colors = ['#FFB7C5','#C8A2C8','#87CEEB','#FFFACD','#ffd6e7','#e0c3fc','#ff85a1','#c65b8a'];
  for (let i = 0; i < count; i++) {
    setTimeout(() => spawnPetal(colors), i * 100);
  }
}

function spawnPetal(colors) {
  const el = document.createElement('div');
  el.className = 'falling-petal';
  const c = colors[Math.floor(Math.random() * colors.length)];
  el.style.cssText = `
    left: ${Math.random() * 100}vw;
    top: -20px;
    background: ${c};
    width: ${8 + Math.random() * 10}px;
    height: ${10 + Math.random() * 12}px;
    animation-duration: ${3.5 + Math.random() * 5}s;
    animation-delay: ${Math.random() * 0.8}s;
    transform: rotate(${Math.random() * 360}deg);
    opacity: ${0.6 + Math.random() * 0.4};
  `;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 9000);
}

/* =============================================
   TYPEWRITER EFFECT
   ============================================= */
function typewriterEffect(elId, text, speed, onDone) {
  const el = document.getElementById(elId);
  if (!el) return;
  el.textContent = '';
  let i = 0;
  const interval = setInterval(() => {
    if (i < text.length) {
      el.textContent += text[i];
      i++;
      /* Add occasional particle on typing */
      if (Math.random() > 0.85) {
        const rect = el.getBoundingClientRect();
        createParticle(rect.right + Math.random() * 40, rect.top + Math.random() * 40, 'sparkle');
      }
    }
    if (i >= text.length) {
      clearInterval(interval);
      if (onDone) setTimeout(onDone, 400);
    }
  }, speed);
}

function typewriterPoem(text, onDone) {
  const el = document.getElementById('poemText');
  if (!el) return;
  el.textContent = '';
  let i = 0;
  const speed = 32;
  const interval = setInterval(() => {
    if (i < text.length) {
      el.textContent += text[i];
      i++;
      /* Add particles during poem */
      if (Math.random() > 0.92) {
        const rect = el.getBoundingClientRect();
        createParticle(rect.right + Math.random() * 60, rect.top + Math.random() * 60, 'sparkle');
      }
    }
    if (i >= text.length) {
      clearInterval(interval);
      el.classList.add('done');
      if (onDone) setTimeout(onDone, 700);
    }
  }, speed);
}

/* =============================================
   MEMORY BUDS (Enhanced)
   ============================================= */
function openBud(index) {
  const bud = document.getElementById('bud' + index);
  if (!bud) return;
  if (!bud.classList.contains('opened')) {
    /* Bloom animation */
    if (window.gsap) {
      gsap.to(bud, {
        scale: 1.15,
        duration: 0.4,
        ease: 'back.out(2)',
        onComplete: () => {
          gsap.to(bud, { scale: 1, duration: 0.3, ease: 'power2.out' });
        }
      });
    }

    bud.classList.add('opened');
    openedBuds.add(index);

    /* Create ripple effect */
    createRippleEffect(bud);

    /* Spawn burst of hearts and sparkles */
    spawnFloatingHearts(bud);
    spawnBudSparkles(bud);

    updateProgress();
  }
  showMemoryModal(index);
}

function createRippleEffect(el) {
  const rect = el.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;

  const ripple = document.createElement('div');
  ripple.style.cssText = `
    position: fixed;
    left: ${cx}px;
    top: ${cy}px;
    width: 20px;
    height: 20px;
    border: 2px solid rgba(255,183,197,0.6);
    border-radius: 50%;
    pointer-events: none;
    z-index: 999;
  `;
  document.body.appendChild(ripple);

  if (window.gsap) {
    gsap.to(ripple, {
      width: 200,
      height: 200,
      left: cx - 100,
      top: cy - 100,
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out',
      onComplete: () => ripple.remove()
    });
  } else {
    setTimeout(() => ripple.remove(), 800);
  }
}

function spawnBudSparkles(anchorEl) {
  const rect = anchorEl.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const sparks = ['✨', '⭐', '🌟', '💫'];

  for (let i = 0; i < 12; i++) {
    const el = document.createElement('div');
    el.className = 'sparkle-burst';
    el.textContent = sparks[i % sparks.length];
    const angle = (i / 12) * 360;
    const dist = 50 + Math.random() * 60;
    const dx = Math.cos((angle * Math.PI) / 180) * dist;
    const dy = Math.sin((angle * Math.PI) / 180) * dist;
    el.style.cssText = `
      left: ${cx}px;
      top: ${cy}px;
      transform: translate(-50%, -50%);
      font-size: ${0.8 + Math.random() * 0.7}rem;
      animation-duration: ${0.8 + Math.random() * 0.5}s;
      animation-delay: ${Math.random() * 0.3}s;
    `;
    document.body.appendChild(el);

    if (window.gsap) {
      gsap.to(el, {
        x: dx,
        y: dy,
        duration: 1,
        ease: 'power2.out',
        onComplete: () => el.remove()
      });
    } else {
      setTimeout(() => el.remove(), 1300);
    }
  }
}

function spawnFloatingHearts(anchorEl) {
  const rect = anchorEl.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const heartEmojis = ['❤️','🩷','💕','💗','💖','💝'];

  for (let i = 0; i < 10; i++) {
    const el = document.createElement('div');
    el.className = 'float-heart';
    el.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    el.style.cssText = `
      left: ${cx + (Math.random() - 0.5) * 80}px;
      top: ${cy}px;
      font-size: ${1 + Math.random() * 0.9}rem;
      animation-duration: ${2 + Math.random() * 1.2}s;
      animation-delay: ${Math.random() * 0.5}s;
    `;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 3500);
  }
}

function updateProgress() {
  const count = openedBuds.size;
  const hint = document.getElementById('progressText');
  if (!hint) return;
  if (count < 6) {
    hint.textContent = `${count} of 6 flowers opened — keep going! ✨`;
  } else {
    hint.textContent = 'All flowers opened! 🌸 Scroll down for something special...';
    setTimeout(revealFinalScene, 1600);
  }
}

/* =============================================
   MEMORY MODAL
   ============================================= */
function showMemoryModal(index) {
  const data = memories[index - 1];
  if (!data) return;

  const overlay = document.getElementById('modalOverlay');
  const photo = document.getElementById('memoryPhoto');
  const placeholder = document.getElementById('memoryPlaceholder');
  const number = document.getElementById('memoryNumber');
  const message = document.getElementById('memoryMessage');

  number.textContent = `Memory ${index}`;
  message.textContent = data.message;

  /* Try loading photo, fall back to gradient placeholder */
  photo.style.display = 'none';
  placeholder.style.display = 'flex';
  placeholder.style.background = data.gradient;
  placeholder.innerHTML = `<span style="font-size:4rem;">${data.emoji}</span>`;

  const testImg = new Image();
  testImg.onload = () => {
    photo.src = data.photo;
    photo.style.display = 'block';
    placeholder.style.display = 'none';
  };
  testImg.onerror = () => {
    /* keep placeholder */
  };
  testImg.src = data.photo;

  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const overlay = document.getElementById('modalOverlay');
  overlay.classList.remove('active');
  document.body.style.overflow = '';
}

/* Close with Escape key */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

/* =============================================
   FINAL SCENE (Premium)
   ============================================= */
function revealFinalScene() {
  const section = document.getElementById('finalScene');
  if (!section) return;
  section.style.display = 'flex';
  section.style.opacity = '0';
  section.style.transition = 'opacity 1.8s ease';

  /* Scroll to final scene */
  section.scrollIntoView({ behavior: 'smooth' });

  setTimeout(() => {
    section.style.opacity = '1';
    buildStars();
    spawnFireflies();
    spawnNightElements();

    setTimeout(() => {
      typewriterPoem(poem, () => {
        const footer = document.getElementById('finalFooter');
        if (footer) {
          footer.style.opacity = '1';
          burstSparkles(footer, 25);
        }
      });
    }, 1000);
  }, 900);
}

function buildStars() {
  const layer = document.getElementById('starsLayer');
  if (!layer) return;
  const sizes = [1.5, 2, 2.5, 3, 1, 1.2, 2.8];
  for (let i = 0; i < 180; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    const sz = sizes[Math.floor(Math.random() * sizes.length)];
    star.style.cssText = `
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      width: ${sz}px;
      height: ${sz}px;
      animation-duration: ${1.5 + Math.random() * 3.5}s;
      animation-delay: ${Math.random() * 5}s;
    `;
    layer.appendChild(star);
  }
}

function spawnFireflies() {
  const section = document.getElementById('finalScene');
  if (!section) return;
  const layer = document.getElementById('firefliesLayer');
  if (!layer) return;

  for (let i = 0; i < 20; i++) {
    const firefly = document.createElement('div');
    firefly.className = 'firefly';
    const duration = 3 + Math.random() * 4;
    const delay = Math.random() * 6;
    firefly.style.cssText = `
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
      animation-iteration-count: infinite;
    `;
    layer.appendChild(firefly);
  }
}

function spawnNightElements() {
  const section = document.getElementById('finalScene');
  if (!section) return;
  const heartEmojis = ['❤️','🩷','💕','💖','✨','🌸','💫','🌟'];

  for (let i = 0; i < 20; i++) {
    const el = document.createElement('div');
    el.className = 'night-heart';
    el.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    el.style.cssText = `
      left: ${Math.random() * 95}%;
      font-size: ${0.9 + Math.random() * 1.4}rem;
      animation-duration: ${9 + Math.random() * 12}s;
      animation-delay: ${Math.random() * 8}s;
    `;
    section.appendChild(el);
  }
}
