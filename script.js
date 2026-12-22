document.addEventListener("DOMContentLoaded", () => {
  /* ========================================
     1. Subtle Falling Golden Snow / Sparkles
     ======================================== */
  const snowCanvases = document.querySelectorAll("#snow-canvas, #memory-snow-canvas");

  snowCanvases.forEach((canvas) => {
    const ctx = canvas.getContext("2d");
    let particles = [];
    const isMemoryCanvas = canvas.id === "memory-snow-canvas";
    const particleCount = isMemoryCanvas ? 68 : 48;

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    const createParticle = () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: (isMemoryCanvas ? Math.random() * 2.0 : Math.random() * 2.2) + 0.7,
      speedY: Math.random() * (isMemoryCanvas ? 0.7 : 0.45) + 0.18,
      speedX: (Math.random() - 0.5) * 0.25,
      opacity: Math.random() * 0.55 + 0.25,
    });

    const initParticles = () => {
      resizeCanvas();
      particles = Array.from({ length: particleCount }, createParticle);
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        p.y += p.speedY;
        p.x += p.speedX;

        if (p.y > canvas.height) {
          p.y = -4;
          p.x = Math.random() * canvas.width;
        }
        if (p.x > canvas.width) p.x = 0;
        if (p.x < 0) p.x = canvas.width;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(243, 229, 171, ${p.opacity})`;
        ctx.fill();

        if (isMemoryCanvas && p.radius > 1.8) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * 2.8, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(212, 175, 55, ${p.opacity * 0.12})`;
          ctx.fill();
        }
      });

      requestAnimationFrame(animate);
    };

    window.addEventListener("resize", resizeCanvas);
    initParticles();
    animate();
  });

  /* ========================================
     2. Smooth Scroll Reveal (IntersectionObserver)
     ======================================== */
  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("visible"));
  }

  /* ========================================
     3. Lightbox Click-to-Enlarge
     ======================================== */
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");
  const photoFrames = document.querySelectorAll(".photo-frame");

  if (!lightbox || !lightboxImg || !lightboxCaption || !lightboxClose) {
    return;
  }

  const openLightbox = (frame) => {
    const src = frame.getAttribute("data-src");
    const caption = frame.getAttribute("data-caption");
    const alt = frame.querySelector("img")?.getAttribute("alt") || "";

    lightboxImg.src = src;
    lightboxImg.alt = alt;
    lightboxCaption.textContent = caption;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImg.src = "";
    document.body.style.overflow = "";
  };

  photoFrames.forEach((frame) => {
    frame.addEventListener("click", () => openLightbox(frame));
    frame.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(frame);
      }
    });
  });

  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.classList.contains("open")) {
      closeLightbox();
    }
  });
});