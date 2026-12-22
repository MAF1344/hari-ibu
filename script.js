gsap.registerPlugin(ScrollTrigger);

const KONTEN = [
  {
    foto: '1.jpg',
    kalimat: 'Seperti gravitasi, kasih Ibu tak terlihat, tapi selalu menjagaku tetap berpijak.',
    keterangan: 'Gravitasi',
  },
  {
    foto: '2.jpg',
    kalimat: 'Ibu adalah sebutan untuk Tuhan di bibir dan hati anak-anak kecil.',
    keterangan: 'William Makepeace Thackeray, Vanity Fair',
  },
  {
    foto: '3.jpg',
    kalimat: 'Ibu itu seperti matahari: aku tumbuh karena hangatnya.',
    keterangan: 'Matahari',
  },
  {
    foto: '4.jpg',
    kalimat: 'Lengan seorang ibu terbuat dari kelembutan; di dalamnya, anak-anak tidur dengan lelap.',
    keterangan: 'Victor Hugo, Les Misérables',
  },
  {
    foto: '5.jpg',
    kalimat: 'Ibu seperti atmosfer: sering tak kusadari, padahal ia yang melindungiku.',
    keterangan: 'Atmosfer',
  },
  {
    foto: '6.jpg',
    kalimat: 'Kurasa hidupku dimulai saat aku terbangun dan mencintai wajah ibuku.',
    keterangan: 'George Eliot, Daniel Deronda',
  },
  {
    foto: '7.jpg',
    kalimat: 'Seperti akar, Ibu bekerja dalam diam agar aku bisa tumbuh tinggi.',
    keterangan: 'Akar',
  },
  {
    foto: '8.jpg',
    kalimat: 'Ibuku cukup banyak direpotkan olehku, tapi kurasa ia menikmatinya.',
    keterangan: 'Mark Twain',
  },
  {
    foto: '9.jpg',
    kalimat: 'Seperti Bintang Utara, Ibu selalu menjadi penunjuk arahku untuk pulang.',
    keterangan: 'Bintang Utara',
  },
  {
    foto: '10.jpg',
    kalimat: 'Segala diriku, atau yang kuharap bisa kucapai, kuberutang pada ibuku tercinta.',
    keterangan: 'Dikaitkan dengan Abraham Lincoln',
  },
];

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function splitWords(teks) {
  return teks
    .split(/\s+/)
    .map((kata) => `<span class="word">${kata}</span>`)
    .join(' ');
}

function buildPairs() {
  const container = document.getElementById('pairs');
  const parts = [];

  KONTEN.forEach((item, i) => {
    const no = i + 1;
    const isOdd = i % 2 === 0;
    const cls = isOdd ? 'odd' : 'even';
    const imgPath = `assets/foto/${item.foto}`;
    const kalimatHtml = splitWords(item.kalimat);

    parts.push(`
      <section class="pair ${cls}" id="pair-${no}" data-index="${i}">
        <div class="pair-inner">
          <div class="pair-photo">
            <div class="polaroid">
              <img
                class="pair-img"
                src="${imgPath}"
                alt=""
                loading="lazy"
                data-file="${item.foto}"
                width="360"
                height="480"
              />
              <div class="placeholder-box" style="display: none">
                Gagal memuat gambar<br>${item.foto}
              </div>
            </div>
          </div>
          <div class="pair-text">
            <!-- <div class="jenis-label">${item.jenis}</div> -->
            <h3 class="kalimat">${kalimatHtml}</h3>
            <p class="caption">${item.keterangan}</p>
          </div>
        </div>
      </section>
    `);
  });

  container.innerHTML = parts.join('');
}

function initHero() {
  const title = document.getElementById('hero-title');
  const text = title.textContent;
  title.innerHTML = text
    .split('')
    .map((ch) => (ch.trim() === '' ? ch : `<span class="letter">${ch}</span>`))
    .join('');

  const letters = document.querySelectorAll('.letter');
  gsap.fromTo(
    letters,
    {opacity: 0, y: 24},
    {
      opacity: 1,
      y: 0,
      stagger: 0.035,
      ease: 'back.out(1.4)',
      duration: 0.45,
    },
  );

  if (!reducedMotion) {
    gsap.to(letters, {
      rotation: () => (Math.random() > 0.5 ? 4 : -4),
      y: () => (Math.random() > 0.5 ? -6 : 6),
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut',
      duration: () => 3 + Math.random() * 2,
      stagger: 0.08,
    });
  }
}

function initFloating() {
  if (reducedMotion) return;
  const bg = document.getElementById('floating-bg');
  const count = 14;
  const shapes = ['♥', '✿', '❀', '✿'];
  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    el.className = 'floating-item';
    el.textContent = shapes[i % shapes.length];
    el.style.left = Math.random() * 100 + 'vw';
    el.style.top = 100 + Math.random() * 40 + 'vh';
    el.style.fontSize = 12 + Math.random() * 14 + 'px';
    el.style.color = ['#d4a373', '#f4c2c2', '#e07a5f'][Math.floor(Math.random() * 3)];
    el.style.opacity = 0.55 + Math.random() * 0.35;
    el.style.animationDuration = 10 + Math.random() * 14 + 's';
    el.style.animationDelay = Math.random() * 8 + 's';
    bg.appendChild(el);
  }
}

function initPairs() {
  const pairs = document.querySelectorAll('.pair');

  pairs.forEach((pair, i) => {
    const isOdd = i % 2 === 0;
    const words = pair.querySelectorAll('.word');
    const photo = pair.querySelector('.pair-img');
    const polaroid = pair.querySelector('.polaroid');
    const inner = pair.querySelector('.pair-inner');
    const dx = reducedMotion ? 0 : isOdd ? -70 : 70;

    // Carousel bergeser sesuai arah scroll (scrub), bolak-balik, tanpa once
    gsap
      .timeline({
        scrollTrigger: {trigger: pair, start: 'top bottom', end: 'bottom top', scrub: true},
      })
      .fromTo(inner, {opacity: 0, scale: reducedMotion ? 1 : 0.88, x: dx}, {opacity: 1, scale: 1, x: 0, ease: 'none', duration: 0.35})
      .to(inner, {opacity: 0, scale: reducedMotion ? 1 : 0.88, x: -dx, ease: 'none', duration: 0.35}, 0.65);

    // Teks muncul per kata, pemicu scroll saja (tanpa scrub), selesai dalam <= 1 detik
    const caption = pair.querySelector('.caption');
    if (reducedMotion) {
      words.forEach((w) => gsap.set(w, {opacity: 1}));
      gsap.set(caption, {opacity: 1});
    } else {
      words.forEach((w) => gsap.set(w, {opacity: 0}));
      gsap.set(caption, {opacity: 0});

      gsap.to(words, {
        opacity: 1,
        duration: 0.4,
        stagger: {amount: 0.5, from: 'start'},
        ease: 'power1.out',
        scrollTrigger: {
          trigger: pair,
          start: 'top 65%',
          toggleActions: 'play none none reverse',
        },
      });

      gsap.to(caption, {
        opacity: 1,
        duration: 0.4,
        scrollTrigger: {
          trigger: pair,
          start: 'top 65%',
          toggleActions: 'play none none reverse',
        },
      });
    }

    // Foto miring, mengambang, parallax (hanya transform)
    if (!reducedMotion) {
      gsap.to(photo, {
        y: -14,
        yoyo: true,
        repeat: -1,
        ease: 'sine.inOut',
        duration: 2.6 + i * 0.15,
        delay: i * 0.12,
      });
      gsap.to(polaroid, {
        rotation: isOdd ? -1.5 : 1.5,
        yoyo: true,
        repeat: -1,
        ease: 'sine.inOut',
        duration: 3.4 + i * 0.18,
        delay: i * 0.1,
      });
    }
    gsap.to(photo, {
      x: isOdd ? -18 : 18,
      scrollTrigger: {
        trigger: pair,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    });
  });
}

function initScrollProgress() {
  const bar = document.querySelector('.scroll-progress-bar');
  const update = () => {
    const max = document.body.scrollHeight - window.innerHeight;
    const pct = max <= 0 ? 0 : (window.scrollY / max) * 100;
    bar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
  };
  window.addEventListener('scroll', update, {passive: true});
  update();
}

function initRestart() {
  const btn = document.getElementById('restart-btn');
  if (!btn) return;
  btn.addEventListener('click', () => {
    window.scrollTo({top: 0, behavior: 'smooth'});
  });
}

function handleImgError(img) {
  const file = img.getAttribute('data-file') || '';
  const polaroid = img.closest('.polaroid');
  const box = polaroid.querySelector('.placeholder-box');
  img.style.display = 'none';
  if (box) {
    box.innerHTML = 'Gagal memuat gambar<br>' + file;
    box.style.display = 'flex';
  }
}

function initImages() {
  const images = document.querySelectorAll('.pair-img');
  let loaded = 0;
  const total = images.length;

  const check = () => {
    loaded++;
    if (loaded >= total) {
      setTimeout(() => {
        if (window.ScrollTrigger) {
          ScrollTrigger.refresh();
        }
      }, 100);
    }
  };

  if (total === 0) {
    check();
    return;
  }

  images.forEach((img) => {
    const markLoaded = () => {
      if (img.complete && img.naturalWidth === 0) {
        handleImgError(img);
      }
      check();
    };
    if (img.complete) {
      markLoaded();
    } else {
      img.addEventListener('load', markLoaded);
      img.addEventListener('error', () => {
        handleImgError(img);
        markLoaded();
      });
    }
    img.addEventListener('error', () => handleImgError(img));
  });
}

document.addEventListener('DOMContentLoaded', () => {
  buildPairs();
  initHero();
  initFloating();
  initScrollProgress();
  initRestart();
  initImages();

  // Setelah gambar dimuat, inisialisasi animasi GSAP yang perlu ukuran benar
  window.addEventListener('load', () => {
    initPairs();
    if (window.ScrollTrigger) {
      ScrollTrigger.refresh();
    }
  });
});
