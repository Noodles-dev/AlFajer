const carContent = document.getElementById("carContent");
const carNotFound = document.getElementById("carNotFound");

const mainCarImage = document.getElementById("mainCarImage");
const mainImageWrapper = document.getElementById("mainImageWrapper");
const thumbnailGallery = document.getElementById("thumbnailGallery");
const galleryIndicators = document.getElementById("galleryIndicators");
const galleryCounter = document.getElementById("galleryCounter");
const galleryPrev = document.getElementById("galleryPrev");
const galleryNext = document.getElementById("galleryNext");

const carTitle = document.getElementById("carTitle");
const carPrice = document.getElementById("carPrice");
const carYear = document.getElementById("carYear");
const carMileage = document.getElementById("carMileage");
const carEngine = document.getElementById("carEngine");
const carTransmission = document.getElementById("carTransmission");

const carDescription = document.getElementById("carDescription");
const carFeatures = document.getElementById("carFeatures");
const bookingButton = document.getElementById("bookingButton");
const inquiryButton = document.getElementById("inquiryButton");

const imageLightbox = document.getElementById("imageLightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.getElementById("lightboxClose");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");
const lightboxCounter = document.getElementById("lightboxCounter");

const carId = new URLSearchParams(window.location.search).get("id");

const selectedCar = cars.find(car =>
    car.id === carId && car.available === true
);

const detailTranslations = {
    ar: {
        backToCars: "← العودة إلى السيارات",
        carDetailsLabel: "تفاصيل السيارة",
        priceLabel: "السعر",
        specifications: "المواصفات الأساسية",
        yearLabel: "سنة الصنع",
        mileageLabel: "المسافة المقطوعة",
        engineLabel: "المحرك",
        transmissionLabel: "ناقل الحركة",
        bookCar: "احجز السيارة",
        askAboutCar: "استفسر عن السيارة",
        descriptionTitle: "وصف السيارة ومميزاتها",
        notFoundTitle: "السيارة غير موجودة",
        notFoundDescription: "ربما تم حذف السيارة أو أنها غير متاحة حاليًا.",
        backToInventory: "تصفح السيارات",
        km: "كم",
        imageAlt: "صورة السيارة"
    },

    en: {
        backToCars: "← Back to Cars",
        carDetailsLabel: "Car Details",
        priceLabel: "Price",
        specifications: "Main Specifications",
        yearLabel: "Model Year",
        mileageLabel: "Mileage",
        engineLabel: "Engine",
        transmissionLabel: "Transmission",
        bookCar: "Book This Car",
        askAboutCar: "Ask About This Car",
        descriptionTitle: "Car Description and Features",
        notFoundTitle: "Car Not Found",
        notFoundDescription: "This car may have been removed or is currently unavailable.",
        backToInventory: "Browse Cars",
        km: "KM",
        imageAlt: "Car image"
    }
};

let currentLanguage = localStorage.getItem("alfajer-language") || "ar";
let carImages = [];
let currentImageIndex = 0;
let touchStartX = 0;
let touchStartY = 0;

function formatPrice(price) {
    return new Intl.NumberFormat(
        currentLanguage === "ar" ? "ar-OM" : "en-OM",
        {
            style: "currency",
            currency: "OMR",
            maximumFractionDigits: 0
        }
    ).format(price);
}

function showCarNotFound() {
    carContent.hidden = true;
    carNotFound.hidden = false;
}

function updateGallery() {
    if (!carImages.length) {
        return;
    }

    const image = carImages[currentImageIndex];

    mainCarImage.src = image;
    mainCarImage.alt = `${detailTranslations[currentLanguage].imageAlt} ${currentImageIndex + 1}`;

    galleryCounter.textContent = `${currentImageIndex + 1} / ${carImages.length}`;

    galleryPrev.hidden = carImages.length <= 1;
    galleryNext.hidden = carImages.length <= 1;

    thumbnailGallery.querySelectorAll(".thumbnail").forEach((button, index) => {
        button.classList.toggle("active", index === currentImageIndex);

        if (index === currentImageIndex) {
            button.scrollIntoView({
                behavior: "smooth",
                block: "nearest",
                inline: "nearest"
            });
        }
    });

    galleryIndicators.querySelectorAll(".gallery-dot").forEach((dot, index) => {
        dot.classList.toggle("active", index === currentImageIndex);
    });

    if (!imageLightbox.hidden) {
        lightboxImage.src = image;
        lightboxCounter.textContent = `${currentImageIndex + 1} / ${carImages.length}`;
    }
}

function goToImage(index) {
    if (!carImages.length) {
        return;
    }

    currentImageIndex = (index + carImages.length) % carImages.length;
    updateGallery();
}

function createGallery() {
    carImages = (
        Array.isArray(selectedCar.images) && selectedCar.images.length
            ? selectedCar.images
            : selectedCar.image
                ? [selectedCar.image]
                : []
    ).slice(0, 15);

    currentImageIndex = 0;

    thumbnailGallery.replaceChildren();
    galleryIndicators.replaceChildren();

    if (!carImages.length) {
        mainCarImage.removeAttribute("src");
        mainCarImage.style.display = "none";
        galleryCounter.hidden = true;
        galleryPrev.hidden = true;
        galleryNext.hidden = true;
        return;
    }

    mainCarImage.style.display = "block";
    galleryCounter.hidden = carImages.length <= 1;

    carImages.forEach((image, index) => {
        const thumbnailButton = document.createElement("button");
        thumbnailButton.type = "button";
        thumbnailButton.className = "thumbnail";
        thumbnailButton.setAttribute("aria-label", `Image ${index + 1}`);

        const thumbnailImage = document.createElement("img");
        thumbnailImage.src = image;
        thumbnailImage.alt = `${detailTranslations[currentLanguage].imageAlt} ${index + 1}`;
        thumbnailImage.loading = "lazy";

        thumbnailButton.appendChild(thumbnailImage);
        thumbnailButton.addEventListener("click", () => goToImage(index));
        thumbnailGallery.appendChild(thumbnailButton);

        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "gallery-dot";
        dot.setAttribute("aria-label", `Image ${index + 1}`);
        dot.addEventListener("click", () => goToImage(index));
        galleryIndicators.appendChild(dot);
    });

    galleryIndicators.hidden = carImages.length <= 1;
    thumbnailGallery.hidden = carImages.length <= 1;

    updateGallery();
}

function openLightbox() {
    if (!carImages.length) {
        return;
    }

    imageLightbox.hidden = false;
    document.body.style.overflow = "hidden";

    lightboxImage.src = carImages[currentImageIndex];
    lightboxCounter.textContent = `${currentImageIndex + 1} / ${carImages.length}`;

    lightboxPrev.hidden = carImages.length <= 1;
    lightboxNext.hidden = carImages.length <= 1;
}

function closeLightbox() {
    imageLightbox.hidden = true;
    document.body.style.overflow = "";
}

function renderCar() {
    if (!selectedCar) {
        showCarNotFound();
        return;
    }

    const t = detailTranslations[currentLanguage];
    const carName = `${selectedCar.brand} ${selectedCar.model}`;

    document.title = `${carName} | معرض الفجر`;

    carTitle.textContent = carName;
    carPrice.textContent = formatPrice(selectedCar.price);

    carYear.textContent = selectedCar.year;

    carMileage.textContent =
        `${Number(selectedCar.mileage).toLocaleString(
            currentLanguage === "ar" ? "ar-OM" : "en-OM"
        )} ${t.km}`;

    carEngine.textContent = selectedCar.engine || "—";
    carTransmission.textContent = selectedCar.transmission || "—";

    carDescription.textContent = selectedCar.description || "";

    carFeatures.replaceChildren();

    (selectedCar.features || []).forEach(feature => {
        const li = document.createElement("li");
        li.textContent = feature;
        carFeatures.appendChild(li);
    });

    createGallery();

    const whatsappNumber = "96899554471";

    const bookingMessage =
        `السلام عليكم، أريد حجز سيارة ${carName}.`;

    const inquiryMessage =
        `السلام عليكم، أريد معرفة المزيد من التفاصيل عن سيارة ${carName}.`;

    bookingButton.href =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(bookingMessage)}`;

    inquiryButton.href =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(inquiryMessage)}`;
}

function updateDetailLanguage(language) {
    currentLanguage = language === "en" ? "en" : "ar";

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;
        const translatedText = detailTranslations[currentLanguage][key];

        if (translatedText) {
            element.textContent = translatedText;
        }
    });

    renderCar();
}

galleryPrev.addEventListener("click", () => {
    goToImage(currentImageIndex - 1);
});

galleryNext.addEventListener("click", () => {
    goToImage(currentImageIndex + 1);
});

mainCarImage.addEventListener("click", openLightbox);

lightboxClose.addEventListener("click", closeLightbox);

lightboxPrev.addEventListener("click", () => {
    goToImage(currentImageIndex - 1);
});

lightboxNext.addEventListener("click", () => {
    goToImage(currentImageIndex + 1);
});

imageLightbox.addEventListener("click", event => {
    if (event.target === imageLightbox) {
        closeLightbox();
    }
});

document.addEventListener("keydown", event => {
    if (!imageLightbox.hidden) {
        if (event.key === "Escape") {
            closeLightbox();
        }

        if (event.key === "ArrowLeft") {
            goToImage(currentImageIndex + 1);
        }

        if (event.key === "ArrowRight") {
            goToImage(currentImageIndex - 1);
        }
    }
});

mainImageWrapper.addEventListener("touchstart", event => {
    touchStartX = event.changedTouches[0].screenX;
    touchStartY = event.changedTouches[0].screenY;
}, { passive: true });

mainImageWrapper.addEventListener("touchend", event => {
    const touchEndX = event.changedTouches[0].screenX;
    const touchEndY = event.changedTouches[0].screenY;

    const differenceX = touchEndX - touchStartX;
    const differenceY = touchEndY - touchStartY;

    if (Math.abs(differenceX) > 45 && Math.abs(differenceX) > Math.abs(differenceY)) {
        if (differenceX > 0) {
            goToImage(currentImageIndex - 1);
        } else {
            goToImage(currentImageIndex + 1);
        }
    }
}, { passive: true });

let mouseStartX = 0;
let mouseStartY = 0;
let mouseIsDown = false;

mainImageWrapper.addEventListener("mousedown", event => {
    mouseStartX = event.clientX;
    mouseStartY = event.clientY;
    mouseIsDown = true;
});

mainImageWrapper.addEventListener("mouseup", event => {
    if (!mouseIsDown) {
        return;
    }

    const differenceX = event.clientX - mouseStartX;
    const differenceY = event.clientY - mouseStartY;

    if (Math.abs(differenceX) > 45 && Math.abs(differenceX) > Math.abs(differenceY)) {
        if (differenceX > 0) {
            goToImage(currentImageIndex - 1);
        } else {
            goToImage(currentImageIndex + 1);
        }
    }

    mouseIsDown = false;
});

mainImageWrapper.addEventListener("mouseleave", () => {
    mouseIsDown = false;
});

imageLightbox.addEventListener("touchstart", event => {
    touchStartX = event.changedTouches[0].screenX;
    touchStartY = event.changedTouches[0].screenY;
}, { passive: true });

imageLightbox.addEventListener("touchend", event => {
    const touchEndX = event.changedTouches[0].screenX;
    const touchEndY = event.changedTouches[0].screenY;

    const differenceX = touchEndX - touchStartX;
    const differenceY = touchEndY - touchStartY;

    if (Math.abs(differenceX) > 45 && Math.abs(differenceX) > Math.abs(differenceY)) {
        if (differenceX > 0) {
            goToImage(currentImageIndex - 1);
        } else {
            goToImage(currentImageIndex + 1);
        }
    }
}, { passive: true });

window.addEventListener("languageChanged", event => {
    updateDetailLanguage(event.detail.language);
});

updateDetailLanguage(currentLanguage);