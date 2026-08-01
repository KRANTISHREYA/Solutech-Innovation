
// ✅ Updated Full JavaScript (Merged & Optimized for Highlights Animation)

document.addEventListener("DOMContentLoaded", () => {
  // ----------------------------
  // Animated Highlights Counter
  // ----------------------------
  const highlightCounters = document.querySelectorAll(".highlight-card h2");

  const animateCounter = (el) => {
    const target = +el.getAttribute("data-target");
    let current = 0;
    const speed = 200;
    const increment = Math.ceil(target / speed);

    const update = () => {
      if (current < target) {
        current += increment;
        el.innerText = `${Math.min(current, target)}+`;
        setTimeout(update, 20);
      } else {
        el.innerText = `${target}+`;
      }
    };

    update();
  };

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  highlightCounters.forEach((el) => observer.observe(el));

  // ----------------------------
  // Testimonial Slider with Auto Slide
  // ----------------------------
  const slides = document.querySelectorAll('.testimonial-slide');
  const prevBtn = document.querySelector('.testimonial-btn.prev');
  const nextBtn = document.querySelector('.testimonial-btn.next');
  let currentSlide = 0;
  let slideInterval;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === index);
    });
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
  }

  function startAutoSlide() {
    slideInterval = setInterval(nextSlide, 2000);
  }

  function stopAutoSlide() {
    clearInterval(slideInterval);
  }

  if (slides.length > 0) {
    showSlide(currentSlide);
    startAutoSlide();

    if (nextBtn && prevBtn) {
      nextBtn.addEventListener('click', () => {
        stopAutoSlide();
        nextSlide();
        startAutoSlide();
      });

      prevBtn.addEventListener('click', () => {
        stopAutoSlide();
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(currentSlide);
        startAutoSlide();
      });
    }
  }

  // ----------------------------
  // Swiper Carousel for Courses
  // ----------------------------
  const swiper = new Swiper('.courses-swiper', {
    loop: true,
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
    autoplay: {
      delay: 2000,
      disableOnInteraction: false,
    },
    slidesPerView: 1,
    spaceBetween: 30,
    breakpoints: {
      768: { slidesPerView: 2 },
      1024: { slidesPerView: 3 },
    },
  });

  // ----------------------------
  // FAQ Accordion Toggle
  // ----------------------------
  document.querySelectorAll('.faq-question').forEach(button => {
    button.addEventListener('click', () => {
      button.classList.toggle('active');
      const answer = button.nextElementSibling;
      if (button.classList.contains('active')) {
        answer.style.maxHeight = answer.scrollHeight + "px";
      } else {
        answer.style.maxHeight = null;
      }
    });
  });
});

// ----------------------------
// Force reflow on load to fix layout jump (for AOS)
// ----------------------------
window.addEventListener('load', function () {
  if (typeof AOS !== 'undefined') {
    AOS.refreshHard();
  }
});

// ----------------------------
// Hide/show navbar on scroll
// ----------------------------
let lastScrollY = window.scrollY;
const navbar = document.querySelector('.new-navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > lastScrollY) {
    navbar.style.transform = 'translateY(-150%)';
  } else {
    navbar.style.transform = 'translateY(0)';
  }
  lastScrollY = window.scrollY;
});

// ----------------------------
// Single Counter (e.g. 2.5 counter)
// ----------------------------
let counter = document.getElementById("counter");
if (counter) {
  let count = 0;
  let target = 2.5;
  let speed = 50;

  function animateSingleCounter() {
    let increment = 0.05;
    let interval = setInterval(() => {
      count += increment;
      if (count >= target) {
        count = target;
        clearInterval(interval);
      }
      counter.innerText = count.toFixed(1);
    }, speed);
  }

  window.onload = animateSingleCounter;
}

// ----------------------------
// Form Validation
// ----------------------------
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    const robotCheck = document.getElementById("robotCheck");
    if (!robotCheck.checked) {
      alert("Please confirm you're not a robot.");
      event.preventDefault();
      return false;
    }

    // Simulate successful submission
    event.preventDefault();
    alert("Message sent successfully!");
    this.reset();
  });
}
  document.addEventListener("DOMContentLoaded", () => {
    const visionCard = document.getElementById("visionCard");
    const missionCard = document.getElementById("missionCard");

    const observerOptions = {
      threshold: 0.5
    };

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          if (entry.target.id === "visionCard") {
            entry.target.classList.add("animate-left");
          } else if (entry.target.id === "missionCard") {
            entry.target.classList.add("animate-right");
          }
          obs.unobserve(entry.target);
        }
      });
    }, observerOptions);

    observer.observe(visionCard);
    observer.observe(missionCard);
  });
document.addEventListener("DOMContentLoaded", () => {
  const studentImage = document.querySelector(".student-img");

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate-in");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  if (studentImage) {
    observer.observe(studentImage);
  }
});
document.addEventListener("DOMContentLoaded", () => {
  const testimonialSection = document.querySelector(".testimonials-section");

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        testimonialSection.classList.add("animate-in");
        obs.unobserve(testimonialSection);
      }
    });
  }, { threshold: 0.5 });

  if (testimonialSection) {
    observer.observe(testimonialSection);
  }

  // Slider logic
  const slides = document.querySelectorAll('.testimonial-slide');
  const prevBtn = document.querySelector('.testimonial-btn.prev');
  const nextBtn = document.querySelector('.testimonial-btn.next');
  let currentSlide = 0;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.remove("active");
      if (i === index) slide.classList.add("active");
    });
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
  }

  function prevSlide() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
  }

  if (nextBtn && prevBtn) {
    nextBtn.addEventListener("click", nextSlide);
    prevBtn.addEventListener("click", prevSlide);
  }

  // Auto slide
  setInterval(nextSlide, 5000);

  showSlide(currentSlide);
});
// ============ SET THIS TO YOUR GAS WEB APP URL ============
const WEB_APP_URL = "https://script.google.com/macros/s/AKfycbzlEswn4ZSdhd94NmONrD0MmapoeU7o-ll9rhLjHeBkejUNTpNxHAYAhoSxqLqTS8VZug/exec";

function toast(msg, ok = true) {
  alert((ok ? '✅ ' : '❌ ') + msg);
}

// ===== Lead form (consultation) =====
const leadForm = document.getElementById('leadForm');
if (leadForm) {
  leadForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const formData = new FormData(this);

    fetch(WEB_APP_URL, {
      method: 'POST',
      body: formData
    })
    .then(response => response.text())
    .then(result => {
      toast('Thanks! We will contact you soon.');
      this.reset();
    })
    .catch(error => {
      toast('There was an error submitting the form.', false);
    });
  });
}

// ===== Auth modals UI =====
const loginModal = document.getElementById('loginModal');
const registerModal = document.getElementById('registerModal');

function openModal(m) { m?.classList.remove('hidden'); }
function closeModal(m) { m?.classList.add('hidden'); }

// open/close buttons
document.getElementById('openLogin')?.addEventListener('click', (e)=>{ e.preventDefault(); openModal(loginModal); });
document.getElementById('closeLogin')?.addEventListener('click', ()=> closeModal(loginModal));
document.getElementById('closeRegister')?.addEventListener('click', ()=> closeModal(registerModal));

document.getElementById('goRegister')?.addEventListener('click', (e)=>{ e.preventDefault(); closeModal(loginModal); openModal(registerModal); });
document.getElementById('goLogin')?.addEventListener('click', (e)=>{ e.preventDefault(); closeModal(registerModal); openModal(loginModal); });

// ===== Register =====
const registerForm = document.getElementById('registerForm');
if (registerForm) {
  registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const payload = {
      action: 'register',
      email: document.getElementById('regEmail')?.value?.trim(),
      password: document.getElementById('regPassword')?.value
    };
    try {
      const data = await fetch(WEB_APP_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }).then(res => res.json());
      if (data.ok) { toast('Registered! You can log in now.'); registerForm.reset(); closeModal(registerModal); openModal(loginModal); }
      else { toast(data.error || 'Registration failed', false); }
    } catch (err) {
      toast('Network error. Please try again.', false);
    }
  });
}

// ===== Login =====
const loginForm = document.getElementById('loginForm');
if (loginForm) {
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const payload = {
      action: 'login',
      email: document.getElementById('loginEmail')?.value?.trim(),
      password: document.getElementById('loginPassword')?.value
    };
    try {
      const data = await fetch(WEB_APP_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }).then(res => res.json());
      if (data.ok) {
        localStorage.setItem('solutech_token', data.token || '');
        toast('Login successful!');
        closeModal(loginModal);
      } else {
        toast(data.error || 'Login failed', false);
      }
    } catch (err) {
      toast('Network error. Please try again.', false);
    }
  });
}

