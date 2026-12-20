// Theme Toggle (Beige par défaut / Dark mode)
const html = document.documentElement;
const themeToggle = document.getElementById("themeToggle");

const savedTheme = localStorage.getItem("eya-portfolio-theme");
html.setAttribute("data-theme", savedTheme || "beige");

themeToggle.addEventListener("click", () => {
  const current = html.getAttribute("data-theme");
  const next = current === "dark" ? "beige" : "dark";
  html.setAttribute("data-theme", next);
  localStorage.setItem("eya-portfolio-theme", next);
});

// Video-style Splash Loader Sequence
const pageLoader = document.getElementById("pageLoader");
const loaderStatus = document.getElementById("loaderStatus");

const initLoader = () => {
  if (!pageLoader) {
    document.body.classList.remove("is-loading");
    document.body.classList.add("loaded");
    return;
  }

  setTimeout(() => {
    if (loaderStatus) loaderStatus.textContent = "READY";
  }, 850);

  setTimeout(() => {
    pageLoader.classList.add("done");
    document.body.classList.remove("is-loading");
    document.body.classList.add("loaded");
  }, 1250);
};

if (document.readyState === "loading") {
  window.addEventListener("DOMContentLoaded", initLoader);
} else {
  initLoader();
}

// 3D ID Badge Flip on Click / Keyboard
const idCard3d = document.getElementById("idCard3d");
if (idCard3d) {
  const toggleFlip = () => idCard3d.classList.toggle("flipped");
  idCard3d.addEventListener("click", toggleFlip);
  idCard3d.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleFlip();
    }
  });
}

// Mobile Menu Toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Hero Typing Effect (like video)
const roles = [
  "Software Developer",
  "Computer Engineer",
  "Full-Stack Developer",
  "Java & Angular Dev"
];

const typingEl = document.getElementById("typingText");
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeLoop() {
  const currentRole = roles[roleIndex];
  charIndex = isDeleting ? charIndex - 1 : charIndex + 1;
  typingEl.textContent = currentRole.slice(0, charIndex);

  let delay = isDeleting ? 42 : 75;
  if (!isDeleting && charIndex === currentRole.length) {
    delay = 1700;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 320;
  }
  setTimeout(typeLoop, delay);
}

typeLoop();

// Scroll Reveal
const revealEls = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

revealEls.forEach((el) => revealObserver.observe(el));

// Subtle 3D Tilt on Display Mockup
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const heroTilt = document.getElementById("heroTilt");

if (heroTilt && !prefersReducedMotion) {
  heroTilt.addEventListener("mousemove", (e) => {
    const rect = heroTilt.getBoundingClientRect();
    const dx = (e.clientX - rect.left) / rect.width - 0.5;
    const dy = (e.clientY - rect.top) / rect.height - 0.5;
    heroTilt.style.transform = `perspective(1000px) rotateY(${dx * 8}deg) rotateX(${-dy * 8}deg)`;
  });
  heroTilt.addEventListener("mouseleave", () => {
    heroTilt.style.transform = "perspective(1000px) rotateY(0deg) rotateX(0deg)";
  });
}

// Scroll Progress & Active Nav Highlight
const scrollProgress = document.getElementById("scrollProgress");
const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-link");

function handleScroll() {
  const scrollY = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  if (scrollProgress && docHeight > 0) {
    scrollProgress.style.width = `${Math.min(100, (scrollY / docHeight) * 100)}%`;
  }

  const pos = scrollY + 150;
  sections.forEach((sec) => {
    const top = sec.offsetTop;
    const height = sec.offsetHeight;
    const id = sec.getAttribute("id");
    if (pos >= top && pos < top + height) {
      navItems.forEach((item) => {
        item.classList.toggle("active", item.getAttribute("href") === `#${id}`);
      });
    }
  });
}

window.addEventListener("scroll", handleScroll, { passive: true });
handleScroll();

// Copy to Clipboard
const copyButtons = document.querySelectorAll("[data-copy]");
const copyToast = document.getElementById("copyToast");
let toastTimer;

copyButtons.forEach((btn) => {
  btn.addEventListener("click", async () => {
    const text = btn.getAttribute("data-copy");
    const badge = btn.querySelector("small");
    try {
      await navigator.clipboard.writeText(text);
      if (badge) {
        const prev = badge.textContent;
        badge.textContent = "✓ Copied";
        setTimeout(() => (badge.textContent = prev), 1800);
      }
      if (copyToast) {
        copyToast.textContent = `✓ Copied to clipboard: ${text}`;
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => (copyToast.textContent = ""), 2200);
      }
    } catch {
      // Fallback
    }
  });
});

// Contact Form -> Direct Email Delivery (eyakilani004@gmail.com)
// Pour un envoi instantané (< 1s), créez un formulaire gratuit sur https://formspree.io (lié à eyakilani004@gmail.com)
// et collez son ID ci-dessous (ex: "xabc1234"), OU une clé https://web3forms.com dans WEB3FORMS_KEY :
const FORMSPREE_ID = "xoewngpr";
const WEB3FORMS_KEY = "";

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const submitBtn = document.getElementById("submitBtn");

if (contactForm) {
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const first = document.getElementById("firstName").value.trim();
    const last = document.getElementById("lastName").value.trim();
    const email = document.getElementById("senderEmail").value.trim();
    const msg = document.getElementById("messageText").value.trim();

    const mailtoFallback = `mailto:eyakilani004@gmail.com?subject=${encodeURIComponent(
      `Opportunity / Message from ${first} ${last}`
    )}&body=${encodeURIComponent(`From: ${first} ${last} (${email})\n\n${msg}`)}`;

    if (window.location.protocol === "file:") {
      if (formStatus) {
        formStatus.className = "form-status error";
        formStatus.innerHTML = `Opened as a local file (<code>file://</code>). Open via <code>http://localhost:8080</code> or <a href="${mailtoFallback}">send via your email app</a>.`;
      }
      window.location.href = mailtoFallback;
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "SENDING...";
    }
    if (formStatus) {
      formStatus.className = "form-status";
      formStatus.textContent = (FORMSPREE_ID || WEB3FORMS_KEY)
        ? "Sending message..."
        : "Sending message... Please wait while FormSubmit delivers your email.";
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 90000);

    try {
      let response;
      let data;

      if (FORMSPREE_ID) {
        response = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
          method: "POST",
          signal: controller.signal,
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            name: `${first} ${last}`,
            email,
            message: msg
          })
        });
        data = await response.json();
        clearTimeout(timeoutId);

        if (response.ok) {
          if (formStatus) {
            formStatus.className = "form-status success";
            formStatus.textContent = "✓ Message sent to eyakilani004@gmail.com!";
          }
          contactForm.reset();
          return;
        }
        throw new Error((data && data.error) || "Formspree error");
      }

      if (WEB3FORMS_KEY) {
        const fd = new FormData();
        fd.append("access_key", WEB3FORMS_KEY);
        fd.append("name", `${first} ${last}`);
        fd.append("email", email);
        fd.append("message", msg);
        fd.append("subject", `Portfolio Opportunity from ${first} ${last}`);

        response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          signal: controller.signal,
          body: fd
        });
        data = await response.json();
        clearTimeout(timeoutId);

        if (response.ok && data.success) {
          if (formStatus) {
            formStatus.className = "form-status success";
            formStatus.textContent = "✓ Message sent to eyakilani004@gmail.com!";
          }
          contactForm.reset();
          return;
        }
        throw new Error((data && data.message) || "Web3Forms error");
      }

      // FormSubmit requires JSON on /ajax/ (FormData causes 500 Server Error)
      response = await fetch("https://formsubmit.co/ajax/eyakilani004@gmail.com", {
        method: "POST",
        signal: controller.signal,
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          name: `${first} ${last}`,
          email,
          message: msg,
          _subject: `Portfolio Opportunity from ${first} ${last}`,
          _template: "table",
          _captcha: "false"
        })
      });

      clearTimeout(timeoutId);
      data = await response.json();

      if (response.ok && (data.success === "true" || data.success === true)) {
        if (formStatus) {
          formStatus.className = "form-status success";
          formStatus.textContent = "✓ Message sent! Thank you, I will reply soon.";
        }
        contactForm.reset();
      } else if (data && data.message && data.message.toLowerCase().includes("activation")) {
        if (formStatus) {
          formStatus.className = "form-status error";
          formStatus.textContent =
            "📩 Activation required: check eyakilani004@gmail.com (Inbox or Spam) and click 'Activate Form', then resend.";
        }
      } else {
        throw new Error((data && data.message) || "Submission failed");
      }
    } catch (err) {
      clearTimeout(timeoutId);
      console.error("Contact form error:", err);
      if (formStatus) {
        formStatus.className = "form-status error";
        formStatus.innerHTML = `Could not send automatically right now. <a href="${mailtoFallback}">Click here to send via your email app</a>.`;
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = "SEND MESSAGE →";
      }
    }
  });
}

// Interactive Screenshot Carousels
document.querySelectorAll("[data-carousel]").forEach((carousel) => {
  const slides = carousel.querySelectorAll(".carousel-slide");
  const counter = carousel.querySelector(".carousel-counter");
  const prevBtn = carousel.querySelector(".carousel-prev");
  const nextBtn = carousel.querySelector(".carousel-next");
  if (!slides.length) return;

  let current = 0;
  const showSlide = (index) => {
    slides[current].classList.remove("active");
    current = (index + slides.length) % slides.length;
    slides[current].classList.add("active");
    if (counter) counter.textContent = `${current + 1} / ${slides.length}`;
  };
  carousel._showSlide = showSlide;

  prevBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    showSlide(current - 1);
  });

  nextBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    showSlide(current + 1);
  });
});

// Media & Certificate Lightbox Preview (Images + Gallery Scroll + Videos)
const certLightbox = document.getElementById("certLightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxVideo = document.getElementById("lightboxVideo");
const lightboxYoutube = document.getElementById("lightboxYoutube");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");

if (certLightbox && lightboxImg && lightboxCaption) {
  let gallerySlides = [];
  let galleryCarousel = null;
  let galleryIndex = 0;
  let wheelLockUntil = 0;

  const updateNavVisibility = () => {
    const showNav = gallerySlides.length > 1;
    lightboxPrev?.classList.toggle("hidden", !showNav);
    lightboxNext?.classList.toggle("hidden", !showNav);
  };

  const renderGallerySlide = (index) => {
    if (!gallerySlides.length) return;
    galleryIndex = (index + gallerySlides.length) % gallerySlides.length;
    const slide = gallerySlides[galleryIndex];
    const caption = slide.getAttribute("data-caption") || "";
    lightboxImg.src = slide.getAttribute("data-lightbox");
    lightboxCaption.textContent = gallerySlides.length > 1
      ? `${caption} (${galleryIndex + 1} / ${gallerySlides.length})`
      : caption;
    if (galleryCarousel?._showSlide) {
      galleryCarousel._showSlide(galleryIndex);
    }
  };

  const resetLightboxMedia = () => {
    if (lightboxVideo) {
      lightboxVideo.pause();
      lightboxVideo.removeAttribute("src");
      lightboxVideo.load();
      lightboxVideo.style.display = "none";
    }
    if (lightboxYoutube) {
      lightboxYoutube.removeAttribute("src");
      lightboxYoutube.style.display = "none";
    }
  };

  const closeLightbox = () => {
    certLightbox.classList.remove("open");
    certLightbox.setAttribute("aria-hidden", "true");
    resetLightboxMedia();
    lightboxImg.style.display = "block";
    gallerySlides = [];
    galleryCarousel = null;
    updateNavVisibility();
  };

  document.querySelectorAll("[data-lightbox]").forEach((btn) => {
    btn.addEventListener("click", () => {
      resetLightboxMedia();
      lightboxImg.style.display = "block";

      const parentCarousel = btn.closest("[data-carousel]");
      if (parentCarousel) {
        galleryCarousel = parentCarousel;
        gallerySlides = Array.from(parentCarousel.querySelectorAll(".carousel-slide"));
        galleryIndex = Math.max(0, gallerySlides.indexOf(btn));
        renderGallerySlide(galleryIndex);
      } else {
        galleryCarousel = null;
        gallerySlides = [];
        lightboxImg.src = btn.getAttribute("data-lightbox");
        lightboxCaption.textContent = btn.getAttribute("data-caption") || "";
      }

      updateNavVisibility();
      certLightbox.classList.add("open");
      certLightbox.setAttribute("aria-hidden", "false");
    });
  });

  document.querySelectorAll("[data-lightbox-video]").forEach((trigger) => {
    const openVideo = () => {
      if (!lightboxVideo) return;
      galleryCarousel = null;
      gallerySlides = [];
      updateNavVisibility();

      resetLightboxMedia();
      lightboxImg.style.display = "none";
      lightboxVideo.style.display = "block";
      lightboxVideo.src = trigger.getAttribute("data-lightbox-video");
      lightboxCaption.textContent = trigger.getAttribute("data-caption") || "";
      certLightbox.classList.add("open");
      certLightbox.setAttribute("aria-hidden", "false");
      lightboxVideo.play().catch(() => {});
    };

    trigger.addEventListener("click", openVideo);
    trigger.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openVideo();
      }
    });
  });

  document.querySelectorAll("[data-lightbox-youtube]").forEach((trigger) => {
    const openYoutube = () => {
      if (!lightboxYoutube) return;
      galleryCarousel = null;
      gallerySlides = [];
      updateNavVisibility();

      resetLightboxMedia();
      lightboxImg.style.display = "none";
      lightboxYoutube.style.display = "block";
      lightboxYoutube.src = trigger.getAttribute("data-lightbox-youtube");
      lightboxCaption.textContent = trigger.getAttribute("data-caption") || "";
      certLightbox.classList.add("open");
      certLightbox.setAttribute("aria-hidden", "false");
    };

    trigger.addEventListener("click", openYoutube);
    trigger.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openYoutube();
      }
    });
  });

  lightboxPrev?.addEventListener("click", (e) => {
    e.stopPropagation();
    renderGallerySlide(galleryIndex - 1);
  });

  lightboxNext?.addEventListener("click", (e) => {
    e.stopPropagation();
    renderGallerySlide(galleryIndex + 1);
  });

  certLightbox.addEventListener("wheel", (e) => {
    if (!certLightbox.classList.contains("open") || gallerySlides.length <= 1) return;
    e.preventDefault();
    const now = Date.now();
    if (now < wheelLockUntil) return;
    wheelLockUntil = now + 220;
    const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    if (delta > 0) {
      renderGallerySlide(galleryIndex + 1);
    } else if (delta < 0) {
      renderGallerySlide(galleryIndex - 1);
    }
  }, { passive: false });

  lightboxClose?.addEventListener("click", closeLightbox);
  certLightbox.addEventListener("click", (e) => {
    if (e.target === certLightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (!certLightbox.classList.contains("open")) return;
    if (e.key === "Escape") {
      closeLightbox();
    } else if (e.key === "ArrowRight" && gallerySlides.length > 1) {
      renderGallerySlide(galleryIndex + 1);
    } else if (e.key === "ArrowLeft" && gallerySlides.length > 1) {
      renderGallerySlide(galleryIndex - 1);
    }
  });
}

// CV Preview & Download Modal
const cvModal = document.getElementById("cvModal");
const openCvBtn = document.getElementById("openCvBtn");
const cvModalClose = document.getElementById("cvModalClose");

if (cvModal && openCvBtn) {
  const closeCvModal = () => {
    cvModal.classList.remove("open");
    cvModal.setAttribute("aria-hidden", "true");
  };

  openCvBtn.addEventListener("click", () => {
    cvModal.classList.add("open");
    cvModal.setAttribute("aria-hidden", "false");
  });

  cvModalClose?.addEventListener("click", closeCvModal);
  cvModal.addEventListener("click", (e) => {
    if (e.target === cvModal) closeCvModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && cvModal.classList.contains("open")) {
      closeCvModal();
    }
  });
}

// Beyond Code Live Chapter Tracker (01 / 06 .. 06 / 06)
const stackCards = document.querySelectorAll(".stack-card[data-chapter]");
const journeyNum = document.getElementById("journeyNum");
const journeyFill = document.getElementById("journeyFill");

if (stackCards.length && journeyNum && journeyFill) {
  const updateJourneyTracker = () => {
    const triggerY = window.innerHeight * 0.42;
    let activeChapter = 1;

    stackCards.forEach((card, idx) => {
      const rect = card.getBoundingClientRect();
      if (rect.top <= triggerY) {
        activeChapter = idx + 1;
      }
    });

    const padded = String(activeChapter).padStart(2, "0");
    journeyNum.innerHTML = `${padded} <span>/ 06</span>`;
    journeyFill.style.height = `${(activeChapter / stackCards.length) * 100}%`;
  };

  window.addEventListener("scroll", updateJourneyTracker, { passive: true });
  updateJourneyTracker();
}

// My Skillset — Seamless Dual-Row Marquee & Category Filters
const skillsMarqueeWrap = document.getElementById("skillsMarqueeWrap");
const skillsFilteredGrid = document.getElementById("skillsFilteredGrid");
const skillFilterBtns = document.querySelectorAll("[data-skill-filter]");

if (skillsMarqueeWrap && skillsFilteredGrid) {
  const originalSkillCards = Array.from(skillsMarqueeWrap.querySelectorAll(".skill-tile"));

  // Clone each track group once for a pixel-exact seamless infinite loop
  skillsMarqueeWrap.querySelectorAll(".skills-track").forEach((track) => {
    const group = track.querySelector(".skills-group");
    if (!group) return;
    const clone = group.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    track.appendChild(clone);
  });

  skillFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-skill-filter");

      skillFilterBtns.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-selected", String(isActive));
      });

      if (filter === "all") {
        skillsMarqueeWrap.hidden = false;
        skillsFilteredGrid.hidden = true;
        skillsFilteredGrid.innerHTML = "";
        return;
      }

      skillsFilteredGrid.innerHTML = "";
      const matches = originalSkillCards.filter(
        (card) => card.getAttribute("data-skill-cat") === filter
      );
      matches.forEach((card, idx) => {
        const copy = card.cloneNode(true);
        copy.style.animationDelay = `${idx * 0.04}s`;
        skillsFilteredGrid.appendChild(copy);
      });

      skillsMarqueeWrap.hidden = true;
      skillsFilteredGrid.hidden = false;
    });
  });
}
