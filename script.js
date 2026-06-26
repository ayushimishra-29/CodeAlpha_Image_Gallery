const galleryItems = document.querySelectorAll(".gallery-item");
const filterButtons = document.querySelectorAll(".filter-btn");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxTitle = document.getElementById("lightbox-title");
const lightboxText = document.getElementById("lightbox-text");

const closeBtn = document.getElementById("closeBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let visibleItems = [...galleryItems];
let currentIndex = 0;

/* ---------------- LIGHTBOX OPEN ---------------- */
galleryItems.forEach((item) => {
    item.addEventListener("click", () => {
        const visibleOnly = [...galleryItems].filter(
            (galleryItem) => !galleryItem.classList.contains("hide")
        );

        visibleItems = visibleOnly;
        currentIndex = visibleItems.indexOf(item);

        openLightbox(item);
    });
});

function openLightbox(item) {
    const img = item.querySelector("img");
    const title = item.querySelector(".overlay h3").textContent;
    const text = item.querySelector(".overlay p").textContent;

    lightboxImg.src = img.src;
    lightboxTitle.textContent = title;
    lightboxText.textContent = text;

    lightbox.classList.add("active");
}

/* ---------------- CLOSE LIGHTBOX ---------------- */
function closeLightbox() {
    lightbox.classList.remove("active");
}

closeBtn.addEventListener("click", closeLightbox);

/* ---------------- NEXT IMAGE ---------------- */
function showNextImage() {
    currentIndex++;
    if (currentIndex >= visibleItems.length) {
        currentIndex = 0;
    }
    openLightbox(visibleItems[currentIndex]);
}

nextBtn.addEventListener("click", showNextImage);

/* ---------------- PREVIOUS IMAGE ---------------- */
function showPrevImage() {
    currentIndex--;
    if (currentIndex < 0) {
        currentIndex = visibleItems.length - 1;
    }
    openLightbox(visibleItems[currentIndex]);
}

prevBtn.addEventListener("click", showPrevImage);

/* ---------------- FILTER BUTTONS ---------------- */
filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        // active button styling
        filterButtons.forEach((btn) => btn.classList.remove("active"));
        button.classList.add("active");

        const filterValue = button.getAttribute("data-filter");

        galleryItems.forEach((item) => {
            const category = item.getAttribute("data-category");

            if (filterValue === "all" || category === filterValue) {
                item.classList.remove("hide");
            } else {
                item.classList.add("hide");
            }
        });
    });
});

/* ---------------- CLOSE LIGHTBOX WHEN CLICKING OUTSIDE IMAGE ---------------- */
lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

/* ---------------- KEYBOARD SUPPORT ---------------- */
document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("active")) return;

    if (e.key === "Escape") {
        closeLightbox();
    } else if (e.key === "ArrowRight") {
        showNextImage();
    } else if (e.key === "ArrowLeft") {
        showPrevImage();
    }
});