const mobileMenu = document.getElementById("mobileMenu");
const mobileNav = document.getElementById("mobileNav");

if (mobileMenu && mobileNav) {

    mobileMenu.addEventListener("click", () => {
        mobileNav.classList.toggle("active");
    });

    const mobileLinks = mobileNav.querySelectorAll("a");

    mobileLinks.forEach((link) => {

        link.addEventListener("click", () => {
            mobileNav.classList.remove("active");
        });

    });
}


/* =========================================================
   LIGHTBOX DAS FOTOS DOS PROJETOS
========================================================= */

const galleryItems = document.querySelectorAll(".gallery-item");

if (galleryItems.length > 0) {

    const lightbox = document.createElement("div");

    lightbox.className = "image-lightbox";

    lightbox.innerHTML = `
        <button
            class="lightbox-close"
            aria-label="Fechar"
        >
            ×
        </button>

        <img
            src=""
            alt=""
        >
    `;

    document.body.appendChild(lightbox);

    const lightboxImage =
        lightbox.querySelector("img");

    const closeButton =
        lightbox.querySelector(".lightbox-close");


    galleryItems.forEach((item) => {

        item.addEventListener("click", () => {

            const image =
                item.querySelector("img");

            if (!image) {
                return;
            }

            lightboxImage.src = image.src;
            lightboxImage.alt = image.alt;

            lightbox.classList.add("active");

            document.body.style.overflow = "hidden";

        });

    });


    const closeLightbox = () => {

        lightbox.classList.remove("active");

        document.body.style.overflow = "";

    };


    closeButton.addEventListener(
        "click",
        closeLightbox
    );


    lightbox.addEventListener(
        "click",
        (event) => {

            if (event.target === lightbox) {
                closeLightbox();
            }

        }
    );


    document.addEventListener(
        "keydown",
        (event) => {

            if (event.key === "Escape") {
                closeLightbox();
            }

        }
    );

}