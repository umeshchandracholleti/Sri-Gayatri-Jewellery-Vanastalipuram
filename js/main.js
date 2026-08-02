document.addEventListener('DOMContentLoaded', () => {
  const preloader = document.querySelector('.preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.classList.add('hidden');
      setTimeout(() => preloader.remove(), 500);
    });
  }

  const navbar = document.querySelector('.navbar');
  const progressBar = document.querySelector('.scroll-progress');

  const updateNavbar = () => {
    if (window.scrollY > 50) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }

    if (progressBar) {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      progressBar.style.width = `${Math.min(progress, 100)}%`;
    }
  };

  window.addEventListener('scroll', updateNavbar);
  updateNavbar();

  const counters = document.querySelectorAll('.counter');
  const animateCounters = () => {
    counters.forEach((counter) => {
      const target = Number(counter.getAttribute('data-target'));
      const duration = 1600;
      const startTime = performance.now();
      const step = (timestamp) => {
        const progress = Math.min((timestamp - startTime) / duration, 1);
        const value = Math.floor(progress * target);
        counter.textContent = value.toLocaleString();
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  };

  const statsSection = document.querySelector('.stats-section');
  if (statsSection) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounters();
          observer.disconnect();
        }
      });
    }, { threshold: 0.5 });
    observer.observe(statsSection);
  }

  const filterButtons = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      filterButtons.forEach((btn) => btn.classList.remove('active'));
      button.classList.add('active');
      const filter = button.getAttribute('data-filter');
      galleryItems.forEach((item) => {
        const matches = filter === '*' || item.classList.contains(filter.replace('.', ''));
        item.style.display = matches ? 'block' : 'none';
      });
    });
  });

  const links = document.querySelectorAll('.navbar-nav .nav-link');
  const sections = Array.from(document.querySelectorAll('main section[id], header.hero-section'));

  const setActiveLink = () => {
    const current = window.scrollY + 140;
    let activeId = '';
    sections.forEach((section) => {
      if (current >= section.offsetTop) {
        activeId = section.id || 'home';
      }
    });
    links.forEach((link) => {
      const href = link.getAttribute('href');
      const isHome = href === 'index.html' || href === '/';
      link.classList.toggle('active', (isHome && activeId === 'home') || (!isHome && href && activeId && href.includes(activeId)));
    });
  };

  window.addEventListener('scroll', setActiveLink);
  setActiveLink();

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  document.querySelectorAll('img').forEach((img) => {
    img.setAttribute('loading', 'lazy');
  });

  if (window.AOS) {
    window.AOS.init({ duration: 800, once: true, easing: 'ease-out-cubic' });
  }
});
