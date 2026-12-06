
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("show");

        menuToggle.setAttribute(
            "aria-expanded",
            isOpen.toString()
        );

    });

   

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("show");
            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

   

    document.addEventListener("click", event => {

        if (
            !navLinks.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {

            navLinks.classList.remove("show");
            menuToggle.setAttribute("aria-expanded", "false");

        }

    });

}



const translations = {

    ar: {

        brand: "معرض الفجر",
        brandSubtitle: "للسيارات",

        home: "الرئيسية",
        cars: "السيارات",
        about: "من نحن",
        contact: "تواصل معنا",

        heroLabel: "معرض الفجر للسيارات",

        heroTitle: 'سيارتك القادمة <span>تبدأ من هنا</span>',

        heroDescription:
            "اكتشف تشكيلتنا المتنوعة من السيارات، واستمتع بتجربة شراء تجمع بين الجودة والثقة والخدمة المتميزة.",

        showCars: "استعرض السيارات",

        whyUs: "لماذا معرض الفجر؟",
        featuresTitle: "تجربة شراء تستحق ثقتك",

        feature1Title: "تشكيلة واسعة",
        feature1Description:
            "مجموعة متنوعة من السيارات لتناسب احتياجاتك وتفضيلاتك المختلفة.",

        feature2Title: "معرض موثوق",
        feature2Description:
            "نحرص على تقديم تجربة تعامل تقوم على الثقة والمصداقية.",

        feature3Title: "خدمة احترافية",
        feature3Description:
            "فريقنا مستعد لمساعدتك والإجابة عن استفساراتك خلال رحلة اختيار السيارة.",

        feature4Title: "خيارات تمويل مرنة",
        feature4Description:
            "خيارات تمويل تساعدك في الوصول إلى السيارة المناسبة لك.",

        feature5Title: "سيارات مختارة بعناية",
        feature5Description:"نهتم بالسيارات المعروضة ونسعى لتقديم معلومات واضحة عنها.",

carsEyebrow: "معرض الفجر للسيارات",
carsTitle: "اكتشف سياراتنا",
carsIntro: "تصفح السيارات المتاحة للبيع واختر السيارة المناسبة لك.",
searchPlaceholder: "ابحث باسم السيارة أو الماركة...",
filterButton: "تصفية السيارات",
brandFilterLabel: "الماركة",
allBrands: "كل الماركات",
yearFilterLabel: "سنة الصنع",
allYears: "كل السنوات",
sortLabel: "ترتيب حسب",
sortHigh: "السعر: الأعلى أولًا",
sortLow: "السعر: الأقل أولًا",
sortNewest: "الأحدث موديلًا",
sortOldest: "الأقدم موديلًا",
priceRangeLabel: "نطاق السعر (ريال عماني)",
resetFilters: "إعادة ضبط الفلاتر",
availableCars: "السيارات المتاحة",
noCarsTitle: "لا توجد سيارات مطابقة",
noCarsDescription: "جرّب تغيير كلمات البحث أو الفلاتر.",
aboutEyebrow: "معرض الفجر للسيارات",
aboutTitle: "من نحن",
aboutIntro: "خبرة وثقة وخدمة متميزة في عالم السيارات.",

aboutStoryTitle: "خبرة تمتد لأكثر من 30 عامًا",
aboutStory: "يمتلك معرض الفجر خبرة تزيد عن 30 عامًا في مجال تجارة السيارات، ويعمل على توفير مجموعة متنوعة من السيارات التي تلبي احتياجات العملاء وتناسب تطلعاتهم. نحرص على تقديم تجربة شراء واضحة وموثوقة، مع الاهتمام بجودة السيارات ومستوى الخدمة.",
aboutDealers: "نعمل على بناء علاقات مميزة مع الوكلاء المعتمدين، بما يساعدنا على توفير خيارات متنوعة من السيارات وتقديم حلول مناسبة لعملائنا.",

aboutServicesTitle: "ما الذي نقدمه؟",

aboutService1Title: "تجارة السيارات",
aboutService1: "نوفر مجموعة من السيارات المختارة بعناية لتناسب مختلف الاحتياجات والتفضيلات.",

aboutService2Title: "خيارات التمويل",
aboutService2: "نساعد عملاءنا في التعرف على خيارات التمويل المتاحة وتسهيل خطوات التقديم.",

aboutService3Title: "خدمة العملاء",
aboutService3: "نحرص على تقديم الدعم والإجابة عن استفسارات العملاء ومساعدتهم خلال رحلة الشراء.",

financingEyebrow: "حلول تمويل السيارات",
financingTitle: "المستندات المطلوبة للتمويل",
financingIntro: "لتسهيل إجراءات التقديم، يرجى تجهيز المستندات التالية:",

document1: "كشف حساب بنكي لآخر 3 أشهر.",
document2: "صورة من البطاقة الشخصية.",
document3: "صورة من رخصة القيادة.",
document4: "شهادة راتب من جهة العمل.",
document5: "شيكات حسب عدد سنوات التمويل.",

financingNote: "قد تختلف متطلبات التمويل وفقًا لشروط جهة التمويل.",

contactEyebrow: "معرض الفجر للسيارات",
contactTitle: "تواصل معنا",
contactIntro: "يسعدنا تواصلك معنا، نحن هنا للإجابة عن استفساراتك ومساعدتك.",

whatsappTitle: "تواصل معنا عبر واتساب",
whatsappIntro: "يمكنك التواصل معنا من خلال أي من الأرقام التالية:",
whatsappNumber1: "واتساب 1",
whatsappNumber2: "واتساب 2",
whatsappNumber3: "واتساب 3",

instagramTitle: "حساب Instagram",
instagramIntro: "تابع أحدث السيارات والأخبار على حسابنا.",

workingHoursTitle: "مواعيد العمل",
workingDays: "السبت – الخميس",
eveningHours: "الفترة المسائية",
friday: "الجمعة",
closed: "مغلق",

locationEyebrow: "موقعنا",
locationTitle: "زورونا في معرض الفجر",
address: "الغبرة الجنوبية، مسقط، سلطنة عُمان",
directions: "الاتجاهات على Google Maps"

    },


    en: {

        brand: "Al Fajer",
        brandSubtitle: "Showroom",

        home: "Home",
        cars: "Cars",
        about: "About Us",
        contact: "Contact Us",

        heroLabel: "Al Fajer Showroom",

        heroTitle: 'Your Next Drive <span>Starts Here</span>',

        heroDescription:
            "Discover our diverse selection of vehicles and enjoy a buying experience built on quality, trust and professional service.",

        showCars: "Explore Cars",

        whyUs: "Why Al Fajer?",
        featuresTitle: "A Buying Experience You Can Trust",

        feature1Title: "Wide Selection",
        feature1Description:
            "A diverse range of vehicles to suit your needs and preferences.",

        feature2Title: "Trusted Showroom",
        feature2Description:
            "We aim to provide a transparent experience built on trust and credibility.",

        feature3Title: "Professional Service",
        feature3Description:
            "Our team is ready to assist you and answer your questions throughout your car selection journey.",

        feature4Title: "Flexible Financing",
        feature4Description:
            "Financing options to help you find a vehicle that suits your needs.",

        feature5Title: "Carefully Selected Cars",
        feature5Description:
            "We pay attention to our vehicle selection and aim to provide clear information.",

        carsEyebrow: "Al Fajer Showroom",
carsTitle: "Explore Our Cars",
carsIntro: "Browse our available vehicles and find the right car for you.",
searchPlaceholder: "Search by brand or model...",
filterButton: "Filter Cars",
brandFilterLabel: "Brand",
allBrands: "All Brands",
yearFilterLabel: "Model Year",
allYears: "All Years",
sortLabel: "Sort By",
sortHigh: "Price: High to Low",
sortLow: "Price: Low to High",
sortNewest: "Newest Model",
sortOldest: "Oldest Model",
priceRangeLabel: "Price Range (OMR)",
resetFilters: "Reset Filters",
availableCars: "Available Cars",
noCarsTitle: "No Matching Cars",
noCarsDescription: "Try changing your search or filters.",
aboutEyebrow: "Al Fajer Showroom",
aboutTitle: "About Us",
aboutIntro: "Experience, trust, and outstanding service in the world of cars.",

aboutStoryTitle: "Over 30 Years of Experience",
aboutStory: "Al Fajer Showroom has over 30 years of experience in car trading. We aim to provide a variety of vehicles that meet our customers' needs and expectations. We focus on offering a clear and reliable buying experience, with attention to vehicle quality and service.",
aboutDealers: "We build strong relationships with authorized dealers to help provide a variety of vehicle options and suitable solutions for our customers.",

aboutServicesTitle: "What We Offer",

aboutService1Title: "Car Trading",
aboutService1: "We offer a carefully selected range of vehicles to suit different needs and preferences.",

aboutService2Title: "Financing Options",
aboutService2: "We help our customers understand available financing options and simplify the application process.",

aboutService3Title: "Customer Service",
aboutService3: "We provide support, answer customer inquiries, and assist them throughout their car-buying journey.",

financingEyebrow: "Car Financing Solutions",
financingTitle: "Required Financing Documents",
financingIntro: "To make the application process easier, please prepare the following documents:",

document1: "Bank statement for the last 3 months.",
document2: "Copy of national ID.",
document3: "Copy of driving license.",
document4: "Salary certificate from the employer.",
document5: "Cheques based on the number of financing years.",

financingNote: "Financing requirements may vary depending on the financing provider's terms.",

contactEyebrow: "Al Fajer Showroom",
contactTitle: "Contact Us",
contactIntro: "We would be happy to hear from you and assist with your inquiries.",

whatsappTitle: "Contact Us on WhatsApp",
whatsappIntro: "You can reach us through any of the following numbers:",
whatsappNumber1: "WhatsApp 1",
whatsappNumber2: "WhatsApp 2",
whatsappNumber3: "WhatsApp 3",

instagramTitle: "Instagram",
instagramIntro: "Follow us for the latest cars and updates.",

workingHoursTitle: "Working Hours",
workingDays: "Saturday – Thursday",
eveningHours: "Evening Hours",
friday: "Friday",
closed: "Closed",

locationEyebrow: "Our Location",
locationTitle: "Visit Al Fajer Showroom",
address: "Al Ghubrah South, Muscat, Oman",
directions: "Get Directions on Google Maps"


    }

};



const languageSwitch = document.getElementById("languageSwitch");

function changeLanguage(language) {

    const selectedLanguage =
        translations[language] ? language : "ar";

   

    document.documentElement.lang = selectedLanguage;

    document.documentElement.dir =
        selectedLanguage === "ar" ? "rtl" : "ltr";

   

    document.querySelectorAll("[data-i18n]").forEach(element => {

        const key = element.getAttribute("data-i18n");

        if (translations[selectedLanguage][key]) {

            element.innerHTML =
                translations[selectedLanguage][key];

        }

    });

    if (languageSwitch) {

        languageSwitch.textContent =
            selectedLanguage === "ar" ? "EN" : "عربي";

    }

    localStorage.setItem("alfajer-language", selectedLanguage);
window.dispatchEvent(
    new CustomEvent("languageChanged", {
        detail: { language: selectedLanguage }
    })
);
}


const savedLanguage =
    localStorage.getItem("alfajer-language") || "ar";

changeLanguage(savedLanguage);



if (languageSwitch) {

    languageSwitch.addEventListener("click", () => {

        const currentLanguage =
            document.documentElement.lang;

        const newLanguage =
            currentLanguage === "ar" ? "en" : "ar";

        changeLanguage(newLanguage);

    });

}
