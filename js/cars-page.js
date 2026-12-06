
const carsGrid = document.getElementById("carsGrid");
const carSearch = document.getElementById("carSearch");
const brandFilter = document.getElementById("brandFilter");
const yearFilter = document.getElementById("yearFilter");
const sortFilter = document.getElementById("sortFilter");

const minPrice = document.getElementById("minPrice");
const maxPrice = document.getElementById("maxPrice");

const filterToggle = document.getElementById("filterToggle");
const filterPanel = document.getElementById("filterPanel");

const resetFilters = document.getElementById("resetFilters");
const emptyReset = document.getElementById("emptyReset");

const emptyState = document.getElementById("emptyState");
const resultsCount = document.getElementById("resultsCount");




const carsPageText = {

    ar: {
        currency: "ر.ع",
        details: "عرض التفاصيل",
        carCount: "سيارة",
        imageAlt: "صورة السيارة"
    },

    en: {
        currency: "OMR",
        details: "View details",
        carCount: "Cars",
        imageAlt: "Car image"
    }

};


function getCarsLanguage() {
    return document.documentElement.lang === "en" ? "en" : "ar";
}



function populateFilters() {

    const availableCars = cars.filter(car => car.available === true);

    const brands = [...new Set(
        availableCars.map(car => car.brand)
    )].sort();

    const years = [...new Set(
        availableCars.map(car => car.year)
    )].sort((a, b) => b - a);

    const language = getCarsLanguage();

    brandFilter.innerHTML = `
        <option value="all">
            ${language === "ar" ? "كل الماركات" : "All brands"}
        </option>
    `;

    yearFilter.innerHTML = `
        <option value="all">
            ${language === "ar" ? "كل السنوات" : "All years"}
        </option>
    `;

    brands.forEach(brand => {
        brandFilter.innerHTML += `
            <option value="${brand}">${brand}</option>
        `;
    });

    years.forEach(year => {
        yearFilter.innerHTML += `
            <option value="${year}">${year}</option>
        `;
    });

}


function renderCars() {

    const language = getCarsLanguage();
    const text = carsPageText[language];

    const search = carSearch.value.trim().toLowerCase();

    const selectedBrand = brandFilter.value;
    const selectedYear = yearFilter.value;
    const minimum = minPrice.value === "" ? 0 : Number(minPrice.value);
    const maximum = maxPrice.value === "" ? Infinity : Number(maxPrice.value);

    let filteredCars = cars.filter(car => {

        if (car.available !== true) return false;

        const matchesSearch =
            `${car.brand} ${car.model} ${car.year}`
                .toLowerCase()
                .includes(search);

        const matchesBrand =
            selectedBrand === "all" || car.brand === selectedBrand;

        const matchesYear =
            selectedYear === "all" || car.year === Number(selectedYear);

        const matchesPrice =
            car.price >= minimum && car.price <= maximum;

        return matchesSearch &&
               matchesBrand &&
               matchesYear &&
               matchesPrice;

    });



    switch (sortFilter.value) {

        case "high":
            filteredCars.sort((a, b) => b.price - a.price);
            break;

        case "low":
            filteredCars.sort((a, b) => a.price - b.price);
            break;

        case "newest":
            filteredCars.sort((a, b) => b.year - a.year);
            break;

        case "oldest":
            filteredCars.sort((a, b) => a.year - b.year);
            break;

    }


    

    resultsCount.textContent =
        `${filteredCars.length} ${text.carCount}`;



    emptyState.hidden = filteredCars.length !== 0;
    carsGrid.style.display =
        filteredCars.length === 0 ? "none" : "grid";


    carsGrid.innerHTML = filteredCars.map(car => {

        const safeId = encodeURIComponent(car.id);
        const safeName = `${car.brand} ${car.model}`;

        return `

            <article class="car-card">

                <a href="car-page.html?id=${safeId}"
                   class="car-card-link"
                   aria-label="${safeName}">

                    <div class="car-image">

                        <img
                            src="${car.image}"
                            alt="${text.imageAlt} ${safeName}"
                            loading="lazy"
                        >

                    </div>

                    <div class="car-info">

                        <h3 class="car-name">
                            ${safeName}
                        </h3>

                        <span class="car-year">
                            ${car.year}
                        </span>

                        <div class="car-card-bottom">

                            <div class="car-price">
                                ${Number(car.price).toLocaleString(
                                    language === "ar" ? "ar-OM" : "en-OM"
                                )}
                                <small>${text.currency}</small>
                            </div>

                            <span class="car-details-link">
                                ${text.details} ←
                            </span>

                        </div>

                    </div>

                </a>

            </article>

        `;

    }).join("");

}


function clearFilters() {

    carSearch.value = "";
    brandFilter.value = "all";
    yearFilter.value = "all";

    sortFilter.value = "high";

    minPrice.value = "";
    maxPrice.value = "";

    renderCars();

}


filterToggle.addEventListener("click", () => {

    const isOpen = filterPanel.classList.toggle("open");

    filterToggle.setAttribute(
        "aria-expanded",
        isOpen.toString()
    );

});




carSearch.addEventListener("input", renderCars);



brandFilter.addEventListener("change", renderCars);
yearFilter.addEventListener("change", renderCars);
sortFilter.addEventListener("change", renderCars);

minPrice.addEventListener("input", renderCars);
maxPrice.addEventListener("input", renderCars);


resetFilters.addEventListener("click", clearFilters);
emptyReset.addEventListener("click", clearFilters);



window.addEventListener("languageChanged", () => {

    const oldBrand = brandFilter.value;
    const oldYear = yearFilter.value;

    populateFilters();

    if ([...brandFilter.options].some(option => option.value === oldBrand)) {
        brandFilter.value = oldBrand;
    }

    if ([...yearFilter.options].some(option => option.value === oldYear)) {
        yearFilter.value = oldYear;
    }

    renderCars();

});




populateFilters();
renderCars();
