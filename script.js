document.addEventListener("DOMContentLoaded", () => {
  // --- 1. Loading Animation Hide ---
  const loader = document.getElementById("loader");
  window.addEventListener("load", () => {
    setTimeout(() => {
      loader.classList.add("hidden");
    }, 500); // Smooth delay
  });

  // --- 2. Mobile Menu Navigation Toggle ---
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");

  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });

  // Close mobile nav when clicking a link
  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
    });
  });

  // --- 3. Scroll Reveal Animations (Intersection Observer) ---
  const sections = document.querySelectorAll(".scroll-section");

  const observerOptions = {
    root: null,
    threshold: 0.15, // Triggers when 15% of section is visible
  };

  const sectionObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target); // Animate once
      }
    });
  }, observerOptions);

  sections.forEach((section) => {
    sectionObserver.observe(section);
  });
});

// --- Full-Screen Gallery Modal & Lightbox Logic ---
document.addEventListener("DOMContentLoaded", () => {
  const openGalleryBtn = document.getElementById("open-gallery-btn");
  const closeGalleryBtn = document.getElementById("close-gallery-btn");
  const galleryModal = document.getElementById("full-gallery-modal");

  const lightboxModal = document.getElementById("lightbox-modal");
  const closeLightboxBtn = document.getElementById("close-lightbox-btn");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");

  // Open Full Gallery Overlay
  if (openGalleryBtn && galleryModal) {
    openGalleryBtn.addEventListener("click", (e) => {
      e.preventDefault();
      galleryModal.classList.add("active");
      document.body.classList.add("modal-open");
    });
  }

  // Close Full Gallery Overlay
  if (closeGalleryBtn && galleryModal) {
    closeGalleryBtn.addEventListener("click", () => {
      galleryModal.classList.remove("active");
      document.body.classList.remove("modal-open");
    });
  }

  // Open Lightbox when clicking any image inside gallery cards or items
  document.querySelectorAll(".gallery-card img, .gallery-item img").forEach((img) => {
    img.addEventListener("click", () => {
      lightboxImg.src = img.src;
      lightboxCaption.textContent = img.alt || "CAC Chariots of Fire";
      lightboxModal.classList.add("active");
      document.body.classList.add("modal-open");
    });
  });

  // Close Lightbox
  if (closeLightboxBtn && lightboxModal) {
    closeLightboxBtn.addEventListener("click", () => {
      lightboxModal.classList.remove("active");
      // Only remove modal-open if full gallery is also closed
      if (!galleryModal.classList.contains("active")) {
        document.body.classList.remove("modal-open");
      }
    });
  }

  // Close modals on pressing 'Escape' key
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lightboxModal.classList.contains("active")) {
        lightboxModal.classList.remove("active");
        if (!galleryModal.classList.contains("active")) {
          document.body.classList.remove("modal-open");
        }
      } else if (galleryModal.classList.contains("active")) {
        galleryModal.classList.remove("active");
        document.body.classList.remove("modal-open");
      }
    }
  });
});

// --- Expanded Video Modal Handler ---
document.addEventListener("DOMContentLoaded", () => {
  const videoCards = document.querySelectorAll(".video-card");
  const videoModal = document.getElementById("video-modal");
  const closeVideoBtn = document.getElementById("close-video-btn");
  const videoPlayer = document.getElementById("expanded-video-player");
  const videoTitle = document.getElementById("expanded-video-title");
  const videoDesc = document.getElementById("expanded-video-desc");

  videoCards.forEach((card) => {
    card.addEventListener("click", () => {
      const videoId = card.getAttribute("data-video-id");
      const title = card.getAttribute("data-title");
      const desc = card.getAttribute("data-description");

      // Set player iframe source with autoplay enabled
      videoPlayer.src = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
      videoTitle.textContent = title;
      videoDesc.textContent = desc;

      videoModal.classList.add("active");
      document.body.classList.add("modal-open");
    });
  });

  const closeVideoModal = () => {
    videoModal.classList.remove("active");
    document.body.classList.remove("modal-open");
    // Clear video src to stop playback audio immediately
    videoPlayer.src = "";
  };

  if (closeVideoBtn) {
    closeVideoBtn.addEventListener("click", closeVideoModal);
  }

  // Close when pressing Escape key
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && videoModal.classList.contains("active")) {
      closeVideoModal();
    }
  });
});