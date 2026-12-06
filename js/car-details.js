const carContent = document.getElementById("carContent");
const carNotFound = document.getElementById("carNotFound");

const mainCarImage = document.getElementById("mainCarImage");
const thumbnailGallery = document.getElementById("thumbnailGallery");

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
        drivetrainLabel: "نظام الدفع",
        bookCar: "احجز السيارة",
        askAboutCar: "استفسر عن السيارة",
        descriptionTitle: "وصف السيارة",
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
        drivetrainLabel: "Drivetrain",
        bookCar: "Book This Car",
        askAboutCar: "Ask About This Car",
        descriptionTitle: "Car Description",
        notFoundTitle: "Car Not Found",
        notFoundDescription: "This car may have been removed or is currently unavailable.",
        backToInventory: "Browse Cars",
        km: "KM",
        imageAlt: "Car image"
    }
};

let currentLanguage =
    localStorage.getItem("alfajer-language") || "ar";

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
   
carDescription.textContent =
    selectedCar.description || "";

carFeatures.replaceChildren();

(selectedCar.features || []).forEach(feature => {
    const li = document.createElement("li");
    li.textContent = feature;
    carFeatures.appendChild(li);
});

const featuresList = document.getElementById("carFeatures");

if (featuresList) {
    featuresList.replaceChildren();

    (selectedCar.features || []).forEach(feature => {
        const li = document.createElement("li");
        li.textContent = feature;
        featuresList.appendChild(li);
    });
}

    
    const images = (
        Array.isArray(selectedCar.images) && selectedCar.images.length
            ? selectedCar.images
            : selectedCar.image
                ? [selectedCar.image]
                : []
    ).slice(0, 15);

    thumbnailGallery.replaceChildren();

    if (images.length) {
        mainCarImage.src = images[0];
        mainCarImage.alt = `${t.imageAlt} - ${carName}`;
        mainCarImage.style.display = "block";

        images.forEach((image, index) => {
            const button = document.createElement("button");
            button.type = "button";
            button.className = "thumbnail";
            button.setAttribute("aria-label", `Image ${index + 1}`);

            const thumbnailImage = document.createElement("img");
            thumbnailImage.src = image;
            thumbnailImage.alt = `${t.imageAlt} ${index + 1}`;

            button.appendChild(thumbnailImage);

            if (index === 0) {
                button.classList.add("active");
            }

            button.addEventListener("click", () => {
                mainCarImage.src = image;

                thumbnailGallery
                    .querySelectorAll(".thumbnail")
                    .forEach(item => item.classList.remove("active"));

                button.classList.add("active");
            });

            thumbnailGallery.appendChild(button);
        });
    } else {
        mainCarImage.removeAttribute("src");
        mainCarImage.alt = t.imageAlt;
        mainCarImage.style.display = "none";
    }

   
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

window.addEventListener("languageChanged", event => {
    updateDetailLanguage(event.detail.language);
});


updateDetailLanguage(currentLanguage);