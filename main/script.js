document.addEventListener("DOMContentLoaded", () => {
    const heroSection = document.querySelector(".hero");
    const heroPhoto = document.getElementById("heroPhoto");
    const imageGlow = document.querySelector(".image-glow");
    const hireBtn = document.querySelector(".btn-hire");

    // 1. Subtle 3D Mouse Parallax on Transparent Image & Glow
    if (heroSection && heroPhoto && imageGlow) {
        heroSection.addEventListener("mousemove", (e) => {
            const { innerWidth, innerHeight } = window;
            const xAxis = (innerWidth / 2 - e.pageX) / 35;
            const yAxis = (innerHeight / 2 - e.pageY) / 35;

            heroPhoto.style.transform = `translate(${xAxis}px, ${yAxis}px)`;
            imageGlow.style.transform = `translate(${-xAxis * 1.5}px, ${-yAxis * 1.5}px)`;
        });

        heroSection.addEventListener("mouseleave", () => {
            heroPhoto.style.transform = `translate(0px, 0px)`;
            imageGlow.style.transform = `translate(0px, 0px)`;
        });
    }

    // 2. Magnetic Hover Micro-Interaction on "Hire Me" Button
    if (hireBtn) {
        hireBtn.addEventListener("mousemove", (e) => {
            const rect = hireBtn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            hireBtn.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
        });

        hireBtn.addEventListener("mouseleave", () => {
            hireBtn.style.transform = `translate(0px, 0px)`;
        });
    }
});

document.addEventListener("DOMContentLoaded", () => {
    const yearEl = document.getElementById("currentYear");
    const backToTopBtn = document.getElementById("backToTop");

    // Auto-update copyright year
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    // Smooth scroll back to top
    if (backToTopBtn) {
        backToTopBtn.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }
});
document.addEventListener("DOMContentLoaded", () => {
    const yearEl = document.getElementById("currentYear");
    const backToTopBtn = document.getElementById("backToTop");

    // Auto-update copyright year
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    // Smooth scroll back to top
    if (backToTopBtn) {
        backToTopBtn.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }
});
// about section

document.addEventListener("DOMContentLoaded", () => {
    // 1. Interactive Tabs Switching
    const tabBtns = document.querySelectorAll(".tab-btn");
    const tabContents = document.querySelectorAll(".tab-content");

    tabBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            const target = btn.getAttribute("data-tab");

            tabBtns.forEach((b) => b.classList.remove("active"));
            tabContents.forEach((c) => c.classList.remove("active"));

            btn.classList.add("active");
            const activeContent = document.getElementById(target);
            if (activeContent) {
                activeContent.classList.add("active");
            }
        });
    });

    // 2. Scroll Reveal Animation
    const reveals = document.querySelectorAll(".reveal");
    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                }
            });
        },
        { threshold: 0.15 }
    );

    reveals.forEach((el) => revealObserver.observe(el));
});
// services section

document.addEventListener("DOMContentLoaded", () => {
    const serviceCards = document.querySelectorAll(".service-card");

    // Track cursor position inside each card for dynamic radial spotlight
    serviceCards.forEach((card) => {
        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            card.style.setProperty("--mouse-x", `${x}px`);
            card.style.setProperty("--mouse-y", `${y}px`);
        });
    });
});
// portfolio section

document.addEventListener("DOMContentLoaded", () => {
    const filterBtns = document.querySelectorAll(".filter-btn");
    const portfolioCards = document.querySelectorAll(".portfolio-card");

    if (filterBtns.length && portfolioCards.length) {
        filterBtns.forEach((btn) => {
            btn.addEventListener("click", () => {
                const selectedFilter = btn.getAttribute("data-filter");

                filterBtns.forEach((b) => b.classList.remove("active"));
                btn.classList.add("active");

                portfolioCards.forEach((card) => {
                    const cardCategory = card.getAttribute("data-category");
                    const shouldShow = selectedFilter === "all" || cardCategory === selectedFilter;

                    if (shouldShow) {
                        card.classList.remove("is-hidden");
                        requestAnimationFrame(() => {
                            card.classList.add("visible");
                        });
                    } else {
                        card.classList.add("is-hidden");
                    }
                });
            });
        });
    }
});
// contract section
document.addEventListener("DOMContentLoaded", () => {
    const contactForm = document.getElementById("contactForm");
    const formStatus = document.getElementById("formStatus");

    if (contactForm && formStatus) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const name = document.getElementById("clientName").value.trim();
            const email = document.getElementById("clientEmail").value.trim();
            const service = document.getElementById("projectService").value;
            const message = document.getElementById("projectMessage").value.trim();
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            formStatus.classList.remove("success", "error");

            if (!name || !email || !message) {
                formStatus.textContent = "Please fill in your name, email, and project details.";
                formStatus.classList.add("error");
                return;
            }

            if (!emailPattern.test(email)) {
                formStatus.textContent = "Please enter a valid email address.";
                formStatus.classList.add("error");
                return;
            }

            formStatus.textContent = `Thanks, ${name}! Your ${service} inquiry has been prepared.`;
            formStatus.classList.add("success");
            contactForm.reset();
        });
    }
});
// gallery section 

document.addEventListener("DOMContentLoaded", () => {
    const galleryItems = document.querySelectorAll(".gallery-item");
    const lightbox = document.getElementById("galleryLightbox");
    const lightboxImg = document.getElementById("lightboxImg");
    const lightboxTitle = document.getElementById("lightboxTitle");
    const lightboxCaption = document.getElementById("lightboxCaption");
    const lightboxClose = document.getElementById("lightboxClose");

    if (galleryItems.length && lightbox && lightboxImg) {
        const closeLightbox = () => {
            lightbox.classList.remove("open");
            lightbox.setAttribute("aria-hidden", "true");
            document.body.style.overflow = "";
        };

        galleryItems.forEach((item) => {
            item.addEventListener("click", () => {
                const src = item.getAttribute("data-src") || item.querySelector("img")?.src;
                const title = item.getAttribute("data-title") || "";
                const caption = item.getAttribute("data-caption") || "";

                lightboxImg.src = src;
                lightboxImg.alt = title;
                lightboxTitle.textContent = title;
                lightboxCaption.textContent = caption;

                lightbox.classList.add("open");
                lightbox.setAttribute("aria-hidden", "false");
                document.body.style.overflow = "hidden";
            });
        });

        lightboxClose?.addEventListener("click", closeLightbox);

        lightbox.addEventListener("click", (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && lightbox.classList.contains("open")) {
                closeLightbox();
            }
        });
    }
});