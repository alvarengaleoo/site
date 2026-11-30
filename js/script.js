const mobileMenu = document.getElementById("mobileMenu");
const mobileNav = document.getElementById("mobileNav");

if (mobileMenu && mobileNav) {

    mobileMenu.addEventListener("click", () => {
        const isOpen = mobileNav.classList.toggle("active");
        mobileMenu.setAttribute("aria-expanded", String(isOpen));
        mobileMenu.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
    });

    const mobileLinks = mobileNav.querySelectorAll("a");

    mobileLinks.forEach((link) => {

        link.addEventListener("click", () => {
            mobileNav.classList.remove("active");
            mobileMenu.setAttribute("aria-expanded", "false");
            mobileMenu.setAttribute("aria-label", "Abrir menu");
        });

    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && mobileNav.classList.contains("active")) {
            mobileNav.classList.remove("active");
            mobileMenu.setAttribute("aria-expanded", "false");
            mobileMenu.setAttribute("aria-label", "Abrir menu");
        }
    });
}

/* Mantém o item de navegação correspondente à seção visível destacado. */
const navItems = [...document.querySelectorAll(".desktop-nav a, .mobile-nav a")];
const homeSections = [...document.querySelectorAll("main > section[id]")];
const setActiveNav = (key) => {
    navItems.forEach((link) => {
        const url = new URL(link.href, window.location.href);
        const hash = url.hash.replace("#", "");
        const isWorksLink = (key === "projetos" || key === "obras") && url.pathname.endsWith("obras.html");
        const isSectionLink = url.pathname.endsWith("index.html") && hash === key;
        if (isWorksLink || isSectionLink) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
    });
};

if (window.location.pathname.endsWith("index.html") || window.location.pathname.endsWith("/")) {
    const updateVisibleSection = () => {
        const marker = window.scrollY + Math.min(window.innerHeight * 0.35, 250);
        let current = "inicio";
        homeSections.forEach((section) => {
            if (section.offsetTop <= marker) current = section.id;
        });
        setActiveNav(current);
    };
    window.addEventListener("scroll", updateVisibleSection, { passive: true });
    window.addEventListener("hashchange", updateVisibleSection);
    updateVisibleSection();
} else {
    const file = window.location.pathname.split("/").pop();
    const pageSection = { "sobre.html": "sobre", "equipe.html": "equipe", "servicos.html": "servicos", "contato.html": "contato" }[file];
    setActiveNav(pageSection || "obras");
}
/* =========================================================
   HERO ROTATIVO
========================================================= */

/* O destaque inicial permanece fixo; os indicadores laterais foram removidos. */


/* =========================================================
   ANIMAÇÕES DE ENTRADA AO ROLAR
========================================================= */

const revealTargets = document.querySelectorAll(
    ".section-heading, .why-viehs-card, .team-card, .service-card, .project-card, .process-item, .contact-content"
);

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    revealTargets.forEach((element, index) => {
        element.classList.add("reveal-on-scroll");
        const siblings = element.parentElement?.querySelectorAll(":scope > .why-viehs-card, :scope > .team-card, :scope > .service-card, :scope > .project-card, :scope > .process-item");
        if (siblings?.length > 1) {
            element.style.setProperty("--reveal-delay", `${(index % siblings.length) * 90}ms`);
        }
    });

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.14 });

    revealTargets.forEach((element) => revealObserver.observe(element));
}


/* CAPAS DAS OBRAS: usa capa.jpeg quando estiver disponível */
document.querySelectorAll(".project-card .project-image img").forEach((image) => {
    const fallbackSource = image.src;
    const coverSource = new URL("capa.jpeg", fallbackSource).href;

    image.addEventListener("error", () => {
        if (image.dataset.fallbackUsed) return;
        image.dataset.fallbackUsed = "true";
        image.src = fallbackSource;
    });

    image.src = coverSource;
});


/* =========================================================
   LIGHTBOX DAS FOTOS DAS OBRAS
========================================================= */

const galleryItems = [...document.querySelectorAll(".gallery-item")];
const galleryImages = galleryItems
    .map((item) => item.querySelector("img"))
    .filter(Boolean);

if (galleryImages.length > 0) {
    const lightbox = document.createElement("div");
    lightbox.className = "image-lightbox";
    lightbox.setAttribute("role", "dialog");
    lightbox.setAttribute("aria-modal", "true");
    lightbox.setAttribute("aria-label", "Galeria de fotos da obra");
    lightbox.innerHTML = `
        <button class="lightbox-close" type="button" aria-label="Fechar galeria">×</button>
        <button class="lightbox-nav lightbox-prev" type="button" aria-label="Foto anterior">‹</button>
        <img src="" alt="">
        <button class="lightbox-nav lightbox-next" type="button" aria-label="Próxima foto">›</button>
    `;

    document.body.appendChild(lightbox);

    const lightboxImage = lightbox.querySelector("img");
    const closeButton = lightbox.querySelector(".lightbox-close");
    const previousButton = lightbox.querySelector(".lightbox-prev");
    const nextButton = lightbox.querySelector(".lightbox-next");
    let activeIndex = 0;

    const showImage = (index) => {
        activeIndex = (index + galleryImages.length) % galleryImages.length;
        const image = galleryImages[activeIndex];
        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;
    };

    const openLightbox = (index) => {
        showImage(index);
        lightbox.classList.add("active");
        document.body.style.overflow = "hidden";
        closeButton.focus();
    };

    const closeLightbox = () => {
        lightbox.classList.remove("active");
        document.body.style.overflow = "";
    };

    galleryItems.forEach((item) => {
        const image = item.querySelector("img");
        if (!image) return;
        item.addEventListener("click", () => openLightbox(galleryImages.indexOf(image)));
    });

    previousButton.addEventListener("click", () => showImage(activeIndex - 1));
    nextButton.addEventListener("click", () => showImage(activeIndex + 1));
    closeButton.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", (event) => {
        if (event.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", (event) => {
        if (!lightbox.classList.contains("active")) return;
        if (event.key === "Escape") closeLightbox();
        if (event.key === "ArrowLeft") showImage(activeIndex - 1);
        if (event.key === "ArrowRight") showImage(activeIndex + 1);
    });

    let touchStartX = null;
    lightbox.addEventListener("touchstart", (event) => {
        touchStartX = event.changedTouches[0].screenX;
    }, { passive: true });

    lightbox.addEventListener("touchend", (event) => {
        if (touchStartX === null) return;
        const distance = event.changedTouches[0].screenX - touchStartX;
        if (Math.abs(distance) > 55) showImage(activeIndex + (distance < 0 ? 1 : -1));
        touchStartX = null;
    }, { passive: true });
}
