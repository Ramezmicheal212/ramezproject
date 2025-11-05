// === Auto year ===
document.getElementById("year").textContent = new Date().getFullYear();

// === Typing animation for hero title ===
(() => {
  const h1 = document.querySelector('.hero h1');
  const text = h1.textContent;
  h1.textContent = '';
  let i = 0;
  const type = () => {
    if (i < text.length) {
      h1.textContent += text.charAt(i);
      i++;
      setTimeout(type, 100);
    } else {
      h1.style.opacity = 1;
    }
  };
  setTimeout(type, 500);
})();

// === Header shadow ===
const header = document.querySelector(".site-header");
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 50);
});

// === Smooth scroll ===
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", e => {
    const target = document.querySelector(link.getAttribute("href"));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth" });
  });
});

// === Scroll reveal ===
const elements = document.querySelectorAll(".fade-up, .fade-in, .section, .project");
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });
elements.forEach((el) => observer.observe(el));

// === Contact form ===


// === Back to top button ===
const toTop = document.querySelector(".to-top");
window.addEventListener("scroll", () => {
  toTop.classList.toggle("show", window.scrollY > 600);
});

// === Page fade in ===
window.addEventListener("load", () => {
  document.body.classList.add("loaded");
});

// === Progressive enhancements (added) ===

// 1) Lazy-load images (non-hero)
document.querySelectorAll('img').forEach((img, i) => {
  if (!img.hasAttribute('loading')) img.loading = i === 0 ? 'eager' : 'lazy';
});

// 2) Scroll progress bar
(() => {
  const bar = document.createElement('div');
  bar.id = 'scroll-progress';
  document.body.appendChild(bar);
  const update = () => {
    const doc = document.documentElement;
    const scrolled = (doc.scrollTop || document.body.scrollTop);
    const max = doc.scrollHeight - doc.clientHeight;
    const p = max > 0 ? scrolled / max : 0;
    bar.style.transform = `scaleX(${p})`;
  };
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
})();

// 3) Theme toggle (persisted, overrides system)
(() => {
  const prefersLight = window.matchMedia?.('(prefers-color-scheme: light)').matches;
  const saved = localStorage.getItem('theme');
  const current = saved || (prefersLight ? 'light' : 'dark');
  document.documentElement.setAttribute('data-theme', current);

  const btn = document.createElement('button');
  btn.className = 'theme-toggle';
  btn.type = 'button';
  btn.setAttribute('aria-label', 'Toggle theme');
  btn.innerHTML = current === 'light' ? '🌞 Light' : '🌙 Dark';
  btn.addEventListener('click', () => {
    const now = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', now);
    localStorage.setItem('theme', now);
    btn.innerHTML = now === 'light' ? '🌞 Light' : '🌙 Dark';
  });
  document.body.appendChild(btn);
})();

// 4) Close mobile nav after clicking a link
(() => {
  const toggle = document.getElementById('nav-toggle');
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.addEventListener('click', () => { if (toggle) toggle.checked = false; });
  });
})();

// 5) Scrollspy: highlight active nav link
(() => {
  const linksById = new Map(
    [...document.querySelectorAll('.nav-links a[href^="#"]')]
      .map(a => [a.getAttribute('href').slice(1), a])
  );
  const spy = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const id = entry.target.id;
      const link = linksById.get(id);
      if (!link) return;
      if (entry.isIntersecting) {
        document.querySelectorAll('.nav-links a.active').forEach(el => el.classList.remove('active'));
        link.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px', threshold: 0.01 });
  document.querySelectorAll('main section[id]').forEach(sec => spy.observe(sec));
})();

// 6) Subtle 3D tilt on hero and project cards
(() => {
  const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;

  const makeTilt = (el, max = 8) => {
    let raf = 0;
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      const rx = (0.5 - y) * max;
      const ry = (x - 0.5) * max;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg)`;
      });
    };
    const reset = () => {
      cancelAnimationFrame(raf);
      el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
    };
    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', reset);
    el.addEventListener('blur', reset, true);
  };

  const hero = document.querySelector('.hero-media');
  if (hero) makeTilt(hero, 6);
  document.querySelectorAll('.project').forEach(card => makeTilt(card, 5));
})();

// 7) Ripple effect on buttons
(() => {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn');
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 650);
  });
})();

// === Modal popups for repair cases ===
(() => {
  document.querySelectorAll('.project').forEach(project => {
    project.addEventListener('click', () => {
      const modalId = project.getAttribute('data-modal');
      const modal = document.getElementById(modalId);
      if (modal) modal.style.display = 'block';
    });
  });
  document.querySelectorAll('.close').forEach(close => {
    close.addEventListener('click', () => {
      close.closest('.modal').style.display = 'none';
    });
  });
  window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
      e.target.style.display = 'none';
    }
  });
})();

// === Animated counters for stats ===
(() => {
  const counters = document.querySelectorAll('.stat-number');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.getAttribute('data-target'));
        let count = 0;
        const increment = target / 100;
        const timer = setInterval(() => {
          count += increment;
          if (count >= target) {
            entry.target.textContent = target + (target === 98 ? '%' : '+');
            clearInterval(timer);
          } else {
            entry.target.textContent = Math.floor(count) + (target === 98 ? '%' : '+');
          }
        }, 30);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(counter => observer.observe(counter));
})();

// === Progress bars animation ===
(() => {
  const progressBars = document.querySelectorAll('.progress');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const width = entry.target.getAttribute('data-width');
        entry.target.style.width = width + '%';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  progressBars.forEach(bar => observer.observe(bar));
})();

// === Enhanced mouse follower ===
(() => {
  const follower = document.createElement('div');
  follower.className = 'cursor-follower';
  document.body.appendChild(follower);

  let mouseX = 0, mouseY = 0, followerX = 0, followerY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  const updateFollower = () => {
    followerX += (mouseX - followerX) * 0.15;
    followerY += (mouseY - followerY) * 0.15;
    follower.style.left = followerX - 10 + 'px';
    follower.style.top = followerY - 10 + 'px';
    requestAnimationFrame(updateFollower);
  };
  updateFollower();

  // Scale on hover for interactive elements
  document.querySelectorAll('a, button, .project, .skill-item').forEach(el => {
    el.addEventListener('mouseenter', () => follower.style.transform = 'scale(1.5)');
    el.addEventListener('mouseleave', () => follower.style.transform = 'scale(1)');
  });
})();

// === Confetti on form submit ===
(() => {
  const form = document.querySelector('.contact-form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    for (let i = 0; i < 50; i++) {
      const confetti = document.createElement('div');
      confetti.className = 'confetti';
      confetti.style.left = Math.random() * 100 + 'vw';
      confetti.style.animationDelay = Math.random() * 3 + 's';
      confetti.style.background = `hsl(${Math.random() * 360}, 100%, 50%)`;
      document.body.appendChild(confetti);
      setTimeout(() => confetti.remove(), 3000);
    }
    alert('Thank you! Your message has been sent. 🎉');
    form.reset();
  });
})();

// === Circuit theme particles ===
(() => {
  const container = document.querySelector('.hero');
  for (let i = 0; i < 30; i++) {
    const particle = document.createElement('div');
    particle.className = 'circuit-particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDelay = Math.random() * 15 + 's';
    particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
    container.appendChild(particle);
  }
})();

// === Fun fact popup ===
(() => {
  const facts = [
    "Did you know? The first smartphone was invented in 1994!",
    "Fun fact: Microsoldering requires a steady hand and a microscope!",
    "Pro tip: Always backup your data before any repair!",
    "Interesting: iPhones use over 100 different screws in their assembly!",
    "Fact: Water damage can corrode circuits in just 48 hours!"
  ];

  setTimeout(() => {
    const popup = document.createElement('div');
    popup.className = 'fun-fact';
    popup.innerHTML = `
      <h4>💡 Fun Fact</h4>
      <p>${facts[Math.floor(Math.random() * facts.length)]}</p>
      <button onclick="this.parentElement.remove()">Got it!</button>
    `;
    document.body.appendChild(popup);
    setTimeout(() => popup.remove(), 10000);
  }, 5000);
})();

// === Gallery image modal ===
(() => {
  const galleryImages = document.querySelectorAll('.gallery-grid img');
  galleryImages.forEach(img => {
    img.addEventListener('click', () => {
      const modal = document.createElement('div');
      modal.style.cssText = `
        position: fixed; top: 0; left: 0; width: 100%; height: 100%;
        background: rgba(0,0,0,0.8); display: flex; align-items: center;
        justify-content: center; z-index: 2000; cursor: pointer;
      `;
      const imgClone = img.cloneNode();
      imgClone.style.maxWidth = '90%';
      imgClone.style.maxHeight = '90%';
      imgClone.style.objectFit = 'contain';
      modal.appendChild(imgClone);
      modal.addEventListener('click', () => modal.remove());
      document.body.appendChild(modal);
    });
  });
})();

// === Parallax effect on hero ===
(() => {
  const hero = document.querySelector('.hero');
  let parallaxY = 0;

  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.5;
    if (hero) hero.style.transform = `translateY(${rate}px)`;
  });
})();

// === Random color shifts ===
(() => {
  const elements = document.querySelectorAll('.skill-item, .project');
  elements.forEach(el => {
    el.addEventListener('mouseenter', () => {
      const hue = Math.random() * 360;
      el.style.filter = `hue-rotate(${hue}deg)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.filter = '';
    });
  });
})();

// === Animated process steps ===
(() => {
  const steps = document.querySelectorAll('.process-step');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.animationPlayState = 'running';
        }, index * 200);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  steps.forEach(step => {
    step.style.animationPlayState = 'paused';
    observer.observe(step);
  });
})();

// === Enhanced floating particles ===
(() => {
  const particlesContainer = document.getElementById('particles');
  for (let i = 0; i < 100; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDelay = Math.random() * 20 + 's';
    particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
    particle.style.width = Math.random() * 6 + 1 + 'px';
    particle.style.height = particle.style.width;
    particle.style.opacity = Math.random() * 0.5 + 0.1;
    particlesContainer.appendChild(particle);
  }
})();

// === Floating particles background ===
(() => {
  const particlesContainer = document.getElementById('particles');
  for (let i = 0; i < 50; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDelay = Math.random() * 10 + 's';
    particle.style.width = Math.random() * 4 + 2 + 'px';
    particle.style.height = particle.style.width;
    particlesContainer.appendChild(particle);
  }
})();
