
const cars = [

   


   

    {
    id: "CAR003",
    brand: "Suzuki",
    model: "Vitara ALLGRIP",
    year: 2022,
    mileage: 100000,
    price: 4300,

    origin: "خليجي / وكالة عمان موسى عبدالرحمن",
    exteriorColor: "أزرق تركوازي وأسود",
    interiorColor: "أسود",
    transmission: "Automatic",
    
    engine: "I4-1600",
    drivetrain: "ALLGRIP",

    image: "images/cars/CAR003/1.jpg",
    images: [
      "images/cars/CAR003/1.jpg",
      "images/cars/CAR003/2.jpg",
      "images/cars/CAR003/3.jpg",
      "images/cars/CAR003/4.jpg",
      "images/cars/CAR003/5.jpg",
      "images/cars/CAR003/6.jpg",
      "images/cars/CAR003/7.jpg"
    ],

    features: [
      "المركبة بحالة ممتازة",
      "رقم 2",
      "طرف ثالث سنة",
      "صيانة الوكالة",
      "مقاعد مخمل وجلد",
      "حساسات اصطفاف خلفية",
      "تحكم من المقود",
      "نظام القيادة الرياضية",
      "مفاتيح الوكالة",
      "العديد من المواصفات"
    ],

     available: true
  },

    

    // 5. Mercedes-Benz G63 AMG 2015
    {
        id: "CAR005",
        brand: "Mercedes-Benz",
        model: "G63 AMG",
        year: 2015,
        mileage: 193000,
        price: 15800,

        origin: "خليجي / وارد وكالة الإمارات",
        exteriorColor: "أبيض",
        interiorColor: "أحمر وأسود جلد",
        transmission: "Automatic",
        
        engine: "V8-5000 CC",
        drivetrain: "",

        image: "images/cars/CAR005/1.jpg",
        images: [
            "images/cars/CAR005/1.jpg",
              "images/cars/CAR005/2.jpg",
                "images/cars/CAR005/3.jpg",
                  "images/cars/CAR005/4.jpg",
                    "images/cars/CAR005/5.jpg",
                      "images/cars/CAR005/6.jpg"

        ],

        description: "مرسيدس G63 AMG موديل 2015.",
        features: [
            "شاشة كاميرا + نفجيشن",
            "حساسات أمامية وخلفية",
            "فتحة سقف",
            "مقاعد جلد مع تبريد وتسخين",
            "تكييف خلفي",
            "تحكم من المقود",
            "شاشات خلفية",
            "سماعات Harman",
            "نقطة عمياء",
            "العديد من المواصفات"
        ],

        available: true
    },


    // 6. MG RX5 Performance 2024
    {
        id: "CAR006",
        brand: "MG",
        model: "RX5 Performance",
        year: 2024,
        mileage: 82000,
        price: 5800,

        origin: "خليجي / وارد وكالة عمان",
        exteriorColor: "رمادي",
        interiorColor: "بيج جلد",
        transmission: "Automatic",
        cylinders: 4,
        engine: "I4-1500 CC",
        drivetrain: "",

        image: "images/cars/CAR006/1.jpg",
        images: [
            "images/cars/CAR006/1.jpg",
            "images/cars/CAR006/2.jpg",
            "images/cars/CAR006/3.jpg",
            "images/cars/CAR006/4.jpg",
            "images/cars/CAR006/5.jpg",
            "images/cars/CAR006/6.jpg"
        ],

        description: "إم جي RX5 Performance موديل 2024.",
        features: [
            "تشغيل بصمة",
            "شاشة كاميرا + نفجيشن",
            "حساسات أمامية وخلفية",
            "فتحة سقف بانوراما",
            "مقاعد جلد مع تبريد وتسخين",
            "تكييف خلفي",
            "تحكم من المقود",
            "كاميرات 360",
            "عداد ديجيتال",
            "شاشة كبيرة للتحكم بالصوت والتكييف",
            "مانع الانزلاق",
            "نزول من المنحدرات",
            "إضاءات Full LED",
            "العديد من المواصفات"
        ],

        available: true
    },


    // 7. Cadillac Escalade 2015
    {
        id: "CAR007",
        brand: "Cadillac",
        model: "Escalade",
        year: 2015,
        mileage: 208000,
        price: 7400,

        origin: "خليجي / وارد وكالة عمان",
        exteriorColor: "أسود",
        interiorColor: "بني جلد",
        transmission: "Automatic",
        cylinders: 8,
        engine: "6200 CC",
        drivetrain: "",

        image: "images/cars/CAR007/1.jpg",
        images: [
            "images/cars/CAR007/1.jpg",
            "images/cars/CAR007/2.jpg",
            "images/cars/CAR007/3.jpg",
            "images/cars/CAR007/4.jpg",
            "images/cars/CAR007/5.jpg",
            "images/cars/CAR007/6.jpg"
        ],

        description: "كاديلاك إسكاليد موديل 2015.",
        features: [
            "تشغيل بصمة",
            "شاشة كاميرا",
            "حساسات أمامية وخلفية",
            "فتحة سقف",
            "مقاعد جلد مع تبريد وتسخين وذاكرة",
            "إضاءات LED",
            "دخول ذكي",
            "تكييف خلفي",
            "هاند بريك إلكتروني",
            "سماعات BOSE",
            "مانع التصادم",
            "عداد ديجيتال",
            "تحكم من المقود",
            "تشغيل عن بعد",
            "درج كهربائي",
            "ثلاجة",
            "شاحن لاسلكي",
            "بروجكتر",
            "العديد من المواصفات"
        ],

        available: true
    },


    // 8. Lexus ES300h 2022
    {
        id: "CAR008",
        brand: "Lexus",
        model: "ES300h",
        year: 2022,
        mileage: 124000,
        price: 9800,

        origin: "خليجي / وارد وكالة الإمارات (الفطيم)",
        exteriorColor: "أبيض",
        interiorColor: "بيج جلد",
        transmission: "Automatic",
        cylinders: 4,
        engine: "I4-2500 CC",
        drivetrain: "",

        image: "images/cars/CAR008/1.jpg",
        images: [
           "images/cars/CAR008/1.jpg",
            "images/cars/CAR008/2.jpg",
            "images/cars/CAR008/3.jpg",
            "images/cars/CAR008/4.jpg",
            "images/cars/CAR008/5.jpg"
        ],

        description: "لكزس ES300h موديل 2022.",
        features: [
            "تشغيل بصمة",
            "شاشة كاميرا",
            "حساسات أمامية وخلفية",
            "فتحة سقف",
            "مقاعد جلد مع تبريد وتسخين وذاكرة",
            "إضاءات LED",
            "دخول ذكي",
            "تكييف خلفي",
            "هاند بريك تلقائي",
            "ستارة خلفية",
            "تحكم من المقود",
            "العديد من المواصفات"
        ],

        available: true
    },


    // 9. BMW X6 M 2021
    {
        id: "CAR009",
        brand: "BMW",
        model: "X6 M",
        year: 2021,
        mileage: 74000,
        price: 21800,
        discount: {
            type: "fixed",

            value: 2100,

        },

        origin: "خليجي / وارد وكالة عمان",
        exteriorColor: "أزرق",
        interiorColor: "عنابي جلد",
        transmission: "Automatic",
        cylinders: 6,
        engine: "V6-3000 CC Twin Turbo",
        drivetrain: "",

        image: "images/cars/CAR009/1.jpg",
        images: [
           "images/cars/CAR009/1.jpg",
            "images/cars/CAR009/2.jpg",
            "images/cars/CAR009/3.jpg",
            "images/cars/CAR009/4.jpg",
            "images/cars/CAR009/5.jpg",
            "images/cars/CAR009/6.jpg",
              "images/cars/CAR009/7.jpg"
        ],

        description: "بي إم دبليو X6 M موديل 2021.",
        features: [
            "تشغيل بصمة",
            "شاشة عداد ديجيتال",
            "شاشة تحكم كبيرة",
            "فتحة سقف بانوراما",
            "حساسات أمامية وخلفية",
            "كاميرات 360",
            "إضاءات LED",
            "دخول ذكي",
            "سماعات Harman",
            "تكييف خلفي مع تحكم",
            "مقاعد جلد كهربائية مع تبريد وتسخين وذاكرة ووضعية مقعد",
            "العديد من المواصفات"
        ],

        available: true
    },


    // 10. Toyota Avalon Limited 2016
    {
        id: "CAR010",
        brand: "Toyota",
        model: "Avalon Limited",
        year: 2016,
        mileage: 217000,
        price: 5300,

        origin: "خليجي / وارد وكالة عمان",
        exteriorColor: "ذهبي",
        interiorColor: "بيج جلد",
        transmission: "Automatic",
        cylinders: 6,
        engine: "V6-3500 CC",
        drivetrain: "",

        image: "images/cars/CAR010/1.jpg",
        images: [
            "images/cars/CAR010/1.jpg",
            "images/cars/CAR010/2.jpg",
            "images/cars/CAR010/3.jpg",
            "images/cars/CAR010/4.jpg",
            "images/cars/CAR010/5.jpg"
        ],

        description: "تويوتا أفالون Limited موديل 2016.",
        features: [
            "تشغيل بصمة",
            "شاشة كاميرا ونفجيشن",
            "فتحة سقف",
            "حساسات أمامية وخلفية",
            "مقاعد جلد مع تبريد وتسخين وذاكرة",
            "إضاءات LED",
            "دخول ذكي",
            "تكييف خلفي مع تحكم",
            "تشغيل عن بعد",
            "العديد من المواصفات"
        ],

        available: true
    },
{
    id: "CAR011",
    brand: "Suzuki",
    model: "Ciaz",
    year: 2023,
    mileage: 145000,
    price: 3200,
    engine: "I4-1500 CC",
    transmission: "Automatic",
    drivetrain: "FWD",
    image: "images/cars/CAR011/1.jpg",
    images: ["images/cars/CAR011/1.jpg",
            "images/cars/CAR011/2.jpg",
            "images/cars/CAR011/3.jpg",
            "images/cars/CAR011/4.jpg",
            "images/cars/CAR011/5.jpg"
            ],
    description: "Suzuki Ciaz 2023، وارد خليجي ووكالة عمان. اللون الخارجي أبيض والداخلي بيج مخمل.",
    features: [
        "بلوتوث",
        "تكييف خلفي",
        "USB",
        "AUX",
        "العديد من المواصفات"
    ],
    available: true
},

{
    id: "CAR012",
    brand: "GMC",
    model: "Yukon SLT",
    year: 2017,
    mileage: 245000,
    price: 8700,
    engine: "V8-5300 CC",
    transmission: "Automatic",
    drivetrain: "4WD",
    image: "images/cars/CAR012/1.jpg",
    images: [
         "images/cars/CAR012/1.jpg",
            "images/cars/CAR012/2.jpg",
            "images/cars/CAR012/3.jpg",
            "images/cars/CAR012/4.jpg",
            "images/cars/CAR012/5.jpg"
    ],
    description: "GMC Yukon SLT 2017، وارد خليجي ووكالة عمان. اللون الخارجي أبيض والداخلي بيج جلد.",
    features: [
        "فتحة سقف",
        "تشغيل بصمة",
        "مقاعد جلد مع تبريد وتسخين",
        "مانع الانزلاق",
        "شاشة كاميرا",
        "شاشة خلفية",
        "حساسات اصطفاف أمامية وخلفية",
        "ثلاجة",
        "مانع تصادم",
        "تكييف مركزي",
        "شاحن لاسلكي",
        "العديد من المواصفات"
    ],
    available: true
},

{
    id: "CAR013",
    brand: "Chery",
    model: "Tiggo S",
    year: 2016,
    mileage: 86000,
    price: 1650,
    engine: "I4-2000 CC",
    transmission: "Automatic",
    drivetrain: "FWD",
    image: "images/cars/CAR013/1.jpg",
    images: [ "images/cars/CAR013/1.jpg",
            "images/cars/CAR013/2.jpg",
            "images/cars/CAR013/3.jpg",
            "images/cars/CAR013/4.jpg",
            "images/cars/CAR013/5.jpg"
            ],
    description: "Chery Tiggo S 2016، وارد خليجي ووكالة عمان. اللون الخارجي بني والداخلي بيج جلد.",
    features: [
        "شاشة وسطية وكاميرا خلفية",
        "تشغيل بصمة",
        "تحكم من المقود",
        "فتحة سقف",
        "حساسات خلفية",
        "مفتاحين الوكالة",
        "مقاعد جلد مع تبريد وتسخين",
        "العديد من المواصفات"
    ],
    available: true
},

{
    id: "CAR014",
    brand: "GMC",
    model: "Acadia SLE",
    year: 2018,
    mileage: 94000,
    price: 5900,
    discount: {
            type: "fixed",

            value: 600,

        },

    engine: "V6-3500 CC",
    transmission: "Automatic",
    drivetrain: "AWD",
    image: "images/cars/CAR014/1.jpg",
    images: [
         "images/cars/CAR014/1.jpg",
            "images/cars/CAR014/2.jpg",
            "images/cars/CAR014/3.jpg",
            "images/cars/CAR014/4.jpg",
            "images/cars/CAR014/5.jpg"
    ],
    description: "GMC Acadia SLE 2018، وارد خليجي ووكالة عمان. اللون الخارجي عنابي والداخلي بيج مخمل.",
    features: [
        "كاميرا خلفية",
        "تشغيل بصمة",
        "شاشة وسطية كبيرة",
        "نقطة عمياء",
        "مثبت السرعة",
        "تكييف خلفي مركزي",
        "مانع الانزلاق",
        "AWD",
        "العديد من المواصفات"
    ],
    available: true
},

{
    id: "CAR016",
    brand: "GMC",
    model: "Sierra",
    year: 2018,
    mileage: 243000,
    price: 6800,
    engine: "V8-5300 CC",
    transmission: "Automatic",
    drivetrain: "4WD",
    image: "images/cars/CAR016/1.jpg",
    images: [
         "images/cars/CAR016/1.jpg",
            "images/cars/CAR016/2.jpg",
            "images/cars/CAR016/3.jpg",
            "images/cars/CAR016/4.jpg",
            "images/cars/CAR016/5.jpg",
            "images/cars/CAR016/6.jpg"
    ],
    description: "GMC Sierra 2018، وارد خليجي ووكالة عمان. اللون الخارجي أبيض والداخلي بيج جلد.",
    features: [
        "كابينة ونصف",
        "شاشة وسطية",
        "حساسات خلفية",
        "تحكم من المقود",
        "شاحن لاسلكي",
        "تشغيل عن بعد",
        "العديد من المواصفات"
    ],
    available: true
},





{
    id: "CAR017",
    brand: "Toyota",
    model: "Camry XLE",
    year: 2018,
    mileage: 189000,
    price: 6500,
    engine: "I4-2500 CC",
    transmission: "Automatic",
    drivetrain: "FWD",
    image: "images/cars/CAR017/1.jpg",
    images: [
         "images/cars/CAR017/1.jpg",
            "images/cars/CAR017/2.jpg",
            "images/cars/CAR017/3.jpg",
            "images/cars/CAR017/4.jpg",
            "images/cars/CAR017/5.jpg",
             "images/cars/CAR017/6.jpg",
              "images/cars/CAR017/7.jpg",
               "images/cars/CAR017/8.jpg"
    ],
    description: "Toyota Camry XLE 2018، وارد كلين تايتل. اللون الخارجي أبيض والداخلي بيج جلد.",
    features: [
        "تشغيل بصمة",
        "شاشة كاميرا",
        "تحكم ستيرنج",
        "مانع الانزلاق",
        "مقاعد جلد كهربائية",
        "فتحة سقف بانوراما",
        "تكييف خلفي",
        "العديد من المواصفات"
    ],
    available: true
},









{
    id: "CAR018",
    brand: "GMC",
    model: "Yukon Denali",
    year: 2022,
    mileage: 97000,
    price: 21500,
    engine: "V8-6200 CC",
    transmission: "Automatic",
    drivetrain: "4WD",
    image: "images/cars/CAR018/1.jpg",
    images: [
         "images/cars/CAR018/1.jpg",
            "images/cars/CAR018/2.jpg",
            "images/cars/CAR018/3.jpg",
            "images/cars/CAR018/4.jpg",
            "images/cars/CAR018/5.jpg"
    ],
    description: "GMC Yukon Denali 2022، وارد خليجي ووكالة عمان. اللون الخارجي رمادي والداخلي بيج جلد.",
    features: [
        "جناح خلفي",
        "تشغيل بصمة",
        "كاميرا خلفية",
        "حساسات أمامية وخلفية",
        "تحكم من المقود",
        "شاشة وسطية 16.8 إنش",
        "شاشات خلفية",
        "باب ذكي يفتح بالرجل",
        "إيقاف تشغيل تلقائي أثناء الوقوف",
        "مقاعد كهربائية",
        "دبل 4x4",
        "نقطة عمياء",
        "درج إلكتروني",
        "تنبيه حركة اقتراب من السيارة",
        "فتحة سقف بانوراما",
        "عداد ديجيتال 11 إنش",
        "بروجكتر أمامي",
        "مرايا ديلوك",
        "سماعات BOSE",
        "مرايا إلكترونية",
        "ثلاجة",
        "تكييف خلفي مركزي",
        "كاميرات 360",
        "خروج عن المسار",
        "مانع التصادم",
        "تخشيب ديكور طبلون والأبواب",
        "صيانة مجانية 100 ألف كم",
        "تأمين شامل عمان والإمارات",
        "العديد من المواصفات"
    ],
    available: true
},


{
    id: "CAR019",
    brand: "Audi",
    model: "A7 Quattro S Line",
    year: 2015,
    mileage: 207000,
    price: 4500,
    engine: "V6 SUPERCHARGED-3000 CC",
    transmission: "Automatic",
    drivetrain: "غير محدد",
    image: "images/cars/CAR019/1.jpg",
    images: [
        "images/cars/CAR019/1.jpg",
        "images/cars/CAR019/2.jpg",
        "images/cars/CAR019/3.jpg",
        "images/cars/CAR019/4.jpg",
        "images/cars/CAR019/5.jpg",
         "images/cars/CAR019/6.jpg",
         "images/cars/CAR019/7.jpg",
         "images/cars/CAR019/8.jpg"
         
    ],
    description: "Audi A7 Quattro S Line 2015، خليجي وارد وكالة عمان. اللون الخارجي رمادي والداخلي بيج جلد.",
    features: [
        "تشغيل بصمة",
        "شاشة كاميرا + نافيجيشن",
        "تحكم ستيرنج",
        "مانع الانزلاق",
        "مقاعد جلد كهربائية",
        "فتحة سقف",
        "تكييف خلفي",
        "ستارة خلفية",
        "نقطة عمياء",
        "حساسات أمامية وخلفية",
        "سماعات BOSE",
        "بروجيكتر",
        "العديد من المواصفات"
    ],
    available: true
},
{
    id: "CAR020",
    brand: "Suzuki",
    model: "Ciaz",
    year: 2020,
    mileage: 118000,
    price: 2500,
    engine: "I4-1500 CC",
    transmission: "Automatic",
    drivetrain: "غير محدد",
    image: "images/cars/CAR020/1.jpg",
    images: [
        "images/cars/CAR020/1.jpg",
        "images/cars/CAR020/2.jpg",
        "images/cars/CAR020/3.jpg",
        "images/cars/CAR020/4.jpg",
        "images/cars/CAR020/5.jpg",
         "images/cars/CAR020/6.jpg",
         "images/cars/CAR020/7.jpg",
         "images/cars/CAR020/8.jpg"
    ],
    description: "Suzuki Ciaz 2020، خليجي وارد وكالة عمان. اللون الخارجي أبيض والداخلي بيج مخمل.",
    features: [
        "بلوتوث",
        "تكييف خلفي",
        "USB",
        "AUX",
        "العديد من المواصفات"
    ],
    available: true
},
{
    id: "CAR021",
    brand: "Volkswagen",
    model: "Teramont",
    year: 2019,
    mileage: 188000,
    price: 5800,
    engine: "V6-3500 CC",
    transmission: "Automatic",
    drivetrain: "غير محدد",
    image: "images/cars/CAR021/1.jpg",
    images: [
        "images/cars/CAR021/1.jpg",
        "images/cars/CAR021/2.jpg",
        "images/cars/CAR021/3.jpg",
        "images/cars/CAR021/4.jpg",
        "images/cars/CAR021/5.jpg",
         "images/cars/CAR021/6.jpg",
         "images/cars/CAR021/7.jpg",
         "images/cars/CAR021/8.jpg"
    ],
    description: "Volkswagen Teramont 2019، خليجي وارد وكالة عمان. اللون الخارجي أبيض والداخلي بيج جلد.",
    features: [
        "تشغيل بصمة",
        "شاشة كاميرا",
        "تحكم ستيرنج",
        "مانع الانزلاق",
        "مقاعد جلد كهربائية",
        "فتحة سقف بانوراما",
        "تكييف خلفي",
        "ستائر أبواب خلفية",
        "نقطة عمياء",
        "حساسات أمامية وخلفية",
        "وضعية القيادة",
        "دبة خلفية كهربائية",
        "7 ركاب",
        "العديد من المواصفات"
    ],
    available: true
},
{
    id: "CAR022",
    brand: "Mercedes-Benz",
    model: "A250 Hatchback",
    year: 2019,
    mileage: 120000,
    price: 6000,
    engine: "I4-2500 CC",
    transmission: "Automatic",
    drivetrain: "غير محدد",
    image: "images/cars/CAR022/1.jpg",
    images: [
         "images/cars/CAR022/1.jpg",
        "images/cars/CAR022/2.jpg",
        "images/cars/CAR022/3.jpg",
        "images/cars/CAR022/4.jpg",
        "images/cars/CAR022/5.jpg",
         "images/cars/CAR022/6.jpg",
         "images/cars/CAR022/7.jpg",
         "images/cars/CAR022/8.jpg",
         "images/cars/CAR022/9.jpg"
    ],
    description: "Mercedes-Benz A250 Hatchback 2019، خليجي وارد وكالة الإمارات. اللون الخارجي أبيض والداخلي أسود جلد وشامواه.",
    features: [
        "تشغيل بصمة",
        "شاشة كبيرة",
        "عداد ديجيتال",
        "تحكم ستيرنج",
        "مانع الانزلاق",
        "مقاعد كهربائية",
        "فتحة سقف بانوراما",
        "ماوس كبير",
        "كاميرا خلفية",
        "نقطة عمياء",
        "حساسات أمامية وخلفية",
        "دخول ذكي",
        "العديد من المواصفات"
    ],
    available: true
},

{
    id: "CAR023",
    brand: "Suzuki",
    model: "Vitara",
    year: 2021,
    mileage: 142000,
    price: 3800,
    engine: "I4-1600 CC",
    transmission: "Automatic",
    
    image: "images/cars/CAR023/1.jpg",
    images: [
        "images/cars/CAR023/1.jpg",
        "images/cars/CAR023/2.jpg",
        "images/cars/CAR023/3.jpg",
        "images/cars/CAR023/4.jpg",
        "images/cars/CAR023/5.jpg",
        "images/cars/CAR023/6.jpg",
        "images/cars/CAR023/7.jpg"
    ],
    description: "Suzuki Vitara 2021، خليجي وارد وكالة عمان. اللون الخارجي أصفر وأسود والداخلي أسود مخمل.",
    features: [
        "تشغيل بصمة",
        "تحكم من المقود",
        "حساسات أمامية وخلفية",
        "مفتاحين الوكالة",
        "مانع الانزلاق",
        "نظام النزول على المنحدرات",
        "بلوتوث",
        "العديد من المواصفات"
    ],
    available: true
},
{
    id: "CAR024",
    brand: "MG",
    model: "RX5 Performance",
    year: 2023,
    mileage: 107000,
    price: 4500,
    engine: "I4-1500 CC",
    transmission: "Automatic",
   
    image: "images/cars/CAR024/1.jpg",
    images: [
        "images/cars/CAR024/1.jpg",
        "images/cars/CAR024/2.jpg",
        "images/cars/CAR024/3.jpg",
        "images/cars/CAR024/4.jpg",
        "images/cars/CAR024/5.jpg",
        "images/cars/CAR024/6.jpg",
        "images/cars/CAR024/7.jpg"
    ],
    description: "MG RX5 Performance 2023، خليجي وارد وكالة عمان. اللون الخارجي أبيض والداخلي بيج جلد.",
    features: [
        "تشغيل بصمة",
        "شاشة كاميرا + نافيجيشن",
        "حساسات أمامية وخلفية",
        "فتحة سقف بانوراما",
        "مقاعد جلد مع تبريد وتسخين",
        "تكييف خلفي",
        "تحكم من المقود",
        "كاميرات 360",
        "عداد ديجيتال",
        "شاشة كبيرة تحكم الصوت والتكييف",
        "مانع الانزلاق",
        "نزول من المنحدرات",
        "إضاءات Full LED",
        "العديد من المواصفات"
    ],
    available: true
},

{
    id: "CAR026",
    brand: "BMW",
    model: "X4",
    year: 2017,
    mileage: 68000,
    price: 7800,
    engine: "I4-2000 CC",
    transmission: "Automatic",
    drivetrain: "غير محدد",
    image: "images/cars/CAR026/1.jpg",
    images: [
        "images/cars/CAR026/1.jpg",
        "images/cars/CAR026/2.jpg",
        "images/cars/CAR026/3.jpg",
        "images/cars/CAR026/4.jpg",
        "images/cars/CAR026/5.jpg",
        "images/cars/CAR026/6.jpg",
        "images/cars/CAR026/7.jpg"
    ],
    description: "BMW X4 2017، خليجي وارد وكالة عمان. اللون الخارجي أسود والداخلي بني جلد.",
    features: [
        "تشغيل بصمة",
        "شاشة كاميرا + نافيجيشن",
        "تحكم ستيرنج",
        "مانع الانزلاق",
        "مقاعد جلد كهربائية",
        "فتحة سقف",
        "تكييف خلفي",
        "كاميرات محيطية",
        "نقطة عمياء",
        "حساسات أمامية وخلفية",
        "وضعية القيادة",
        "دبة خلفية كهربائية",
        "سماعات Harman Kardon",
        "بروجيكتر",
        "العديد من المواصفات"
    ],
    available: true
},
{
    id: "CAR025",
    brand: "Hyundai",
    model: "Accent",
    year: 2023,
    mileage: 124000,
    price: 4000,
    engine: "I4-1600 CC",
    transmission: "Automatic",
    drivetrain: "غير محدد",
    image: "images/cars/CAR025/1.jpg",
    images: [
        "images/cars/CAR025/1.jpg",
        "images/cars/CAR025/2.jpg",
        "images/cars/CAR025/3.jpg",
        "images/cars/CAR025/4.jpg",
        "images/cars/CAR025/5.jpg",
        "images/cars/CAR025/6.jpg",
        "images/cars/CAR025/7.jpg"
    ],
    description: "Hyundai Accent 2023، خليجي وارد وكالة عمان. اللون الخارجي فضي والداخلي بيج مخمل.",
    features: [
        "تحكم ستيرنج",
        "مانع الانزلاق",
        "تكييف خلفي",
        "مفتاحين الوكالة",
        "حساسات خلفية",
        "العديد من المواصفات"
    ],
    available: true
},


{
    id: "CAR002",
    brand: "GMC",
    model: "Acadia SLE",
    year: 2018,
    mileage: 96000,
    price: 5500,
    engine: "V6-3500 CC",
    transmission: "Automatic",
    drivetrain: "AWD",
    image: "images/cars/CAR002/1.jpg",
    images: [
        "images/cars/CAR002/1.jpg",
        "images/cars/CAR002/2.jpg",
        "images/cars/CAR002/3.jpg",
        "images/cars/CAR002/4.jpg",
        "images/cars/CAR002/5.jpg",
        "images/cars/CAR002/6.jpg",
        "images/cars/CAR002/7.jpg"
    ],
    description: "GMC Acadia SLE 2018، خليجي وارد خليجي عمان. اللون الخارجي عنابي والداخلي بيج مخمل.",
    features: [
        "كاميرا خلفية",
        "تشغيل بصمة",
        "شاشة وسطية كبيرة",
        "نقطة عمياء",
        "مثبت السرعة",
        "تكييف خلفي مركزي",
        "مانع الانزلاق",
        "AWD",
        "العديد من المواصفات"
    ],
    available: true
},
{
    id: "CAR001",
    brand: "Audi",
    model: "Q7",
    year: 2014,
    mileage: 104000,
    price: 3500,
    engine: "V6-3000 CC",
    transmission: "Automatic",
    drivetrain: "غير محدد",
    image: "images/cars/CAR001/1.jpg",
    images: [
        "images/cars/CAR001/1.jpg",
        "images/cars/CAR001/2.jpg",
        "images/cars/CAR001/3.jpg",
        "images/cars/CAR001/4.jpg",
        "images/cars/CAR001/5.jpg",
        "images/cars/CAR001/6.jpg",
        "images/cars/CAR001/7.jpg"
    ],
    description: "Audi Q7 2014، خليجي وارد وكالة عمان. اللون الخارجي بني والداخلي بيج جلد.",
    features: [
        "فتحة سقف بانوراما",
        "تشغيل بصمة",
        "حساسات أمامية وخلفية",
        "كاميرا خلفية",
        "مقاعد بيج كهربائية",
        "تحكم ستيرنج",
        "مانع الانزلاق",
        "تكييف خلفي مع تحكم",
        "دبة كهربائية",
        "مقاعد خلفية 7 ركاب",
        "مفتاحين الوكالة",
        "صيانة الوكالة",
        "العديد من المواصفات"
    ],
    available: true
},
{
    id: "CAR004",
    brand: "Land Rover",
    model: "Discovery",
    year: 2017,
    mileage: 144000,
    price: 6800,
    engine: "V6-3000 CC",
    transmission: "Automatic",
    drivetrain: "غير محدد",
    image: "images/cars/CAR004/1.jpg",
    images: [
        "images/cars/CAR004/1.jpg",
        "images/cars/CAR004/2.jpg",
        "images/cars/CAR004/3.jpg",
        "images/cars/CAR004/4.jpg",
        "images/cars/CAR004/5.jpg",
        "images/cars/CAR004/6.jpg",
        "images/cars/CAR004/7.jpg",
         "images/cars/CAR004/8.jpg"
    ],
    description: "Land Rover Discovery 2017، خليجي وارد وكالة عمان. اللون الخارجي أحمر والداخلي بيج جلد.",
    features: [
        "تشغيل بصمة",
        "دخول بصمة",
        "تحكم ستيرنج",
        "مانع الانزلاق",
        "تكييف خلفي مع تحكم",
        "دبة كهربائية",
        "شاشة أمامية نافيجيشن + كاميرا خلفية",
        "حساسات أمامية وخلفية",
        "سماعات MERIDIAN",
        "فتحة سقف",
        "نظام نزول عن المنحدرات",
        "مقاعد خلفية 7 ركاب",
        "مفتاحين الوكالة",
        "العديد من المواصفات"
    ],
    available: true
},

   
{
    id: "CAR027",
    brand: "Suzuki",
    model: "Ciaz",
    year: 2023,
    mileage: 145000,
    price: 3200,
    engine: "I4-1500 CC",
    transmission: "Automatic",
    drivetrain: "غير محدد",
    image: "images/cars/CAR027/1.jpg",
    images: [
        "images/cars/CAR027/1.jpg",
        "images/cars/CAR027/2.jpg",
        "images/cars/CAR027/3.jpg",
        "images/cars/CAR027/4.jpg",
        "images/cars/CAR027/5.jpg",
        "images/cars/CAR027/6.jpg",
        "images/cars/CAR027/7.jpg"
    ],
    description: "Suzuki Ciaz 2023، خليجي وارد وكالة عمان. اللون الخارجي أبيض والداخلي بيج مخمل.",
    features: [
        "بلوتوث",
        "تكييف خلفي",
        "USB",
        "AUX",
        "العديد من المواصفات"
    ],
    available: true
},
{
    id: "CAR015",
    brand: "Toyota",
    model: "Camry XLE",
    year: 2018,
    mileage: 189000,
    price: 6500,
    engine: "I4-2500 CC",
    transmission: "Automatic",
    drivetrain: "غير محدد",
    image: "images/cars/CAR015/1.jpg",
    images: [
        "images/cars/CAR015/1.jpg",
        "images/cars/CAR015/2.jpg",
        "images/cars/CAR015/3.jpg",
        "images/cars/CAR015/4.jpg",
        "images/cars/CAR015/5.jpg",
        "images/cars/CAR015/6.jpg",
        "images/cars/CAR015/7.jpg"
    ],
    description: "Toyota Camry XLE 2018، وارد كلين تايتل. اللون الخارجي أبيض والداخلي بيج جلد.",
    features: [
        "تشغيل بصمة",
        "شاشة كاميرا",
        "تحكم ستيرنج",
        "مانع الانزلاق",
        "مقاعد جلد كهربائية",
        "فتحة سقف بانوراما",
        "تكييف خلفي",
        "العديد من المواصفات"
    ],
    available: true
},
{
    id: "CAR028",
    brand: "BMW",
    model: "530i Highline",
    year: 2018,
    mileage: 130000,
    price: 8800,
    engine: "I4-2000 CC",
    transmission: "Automatic",
    drivetrain: "غير محدد",
    image: "images/cars/CAR028/1.jpg",
    images: [
        "images/cars/CAR028/1.jpg",
        "images/cars/CAR028/2.jpg",
        "images/cars/CAR028/3.jpg",
        "images/cars/CAR028/4.jpg",
        "images/cars/CAR028/5.jpg",
        "images/cars/CAR028/6.jpg",
        "images/cars/CAR028/7.jpg"
    ],
    description: "BMW 530i Highline 2018، خليجي وارد وكالة عمان. اللون الخارجي أبيض والداخلي بني جلد.",
    features: [
        "فتحة سقف بانوراما",
        "تشغيل بصمة",
        "حساسات أمامية وخلفية",
        "كاميرات 360",
        "مقاعد كهربائية",
        "تحكم ستيرنج",
        "مانع الانزلاق",
        "تكييف خلفي مع تحكم",
        "شاشات خلفية",
        "أبواب شفط",
        "دبة كهربائية",
        "إضاءة داخلية متعددة الألوان",
        "نافيجيشن",
        "عداد ديجيتال",
        "نقطة عمياء",
        "الخروج عن المسار",
        "رادار مانع التصادم",
        "قيادة ذاتية",
        "بروجيكتر",
        "مفتاحين الوكالة",
        "العديد من المواصفات"
    ],
    available: true
},
{
    id: "CAR029",
    brand: "Mitsubishi",
    model: "Montero Sport",
    year: 2022,
    mileage: 76000,
    price: 8500,
    engine: "V6-3000 CC",
    transmission: "Automatic",
    drivetrain: "4WD",
    image: "images/cars/CAR029/1.jpg",
    images: [
        "images/cars/CAR029/1.jpg",
        "images/cars/CAR029/2.jpg",
        "images/cars/CAR029/3.jpg",
        "images/cars/CAR029/4.jpg",
        "images/cars/CAR029/5.jpg",
        "images/cars/CAR029/6.jpg",
        "images/cars/CAR029/7.jpg"
    ],
    description: "Mitsubishi Montero Sport 2022، خليجي وارد وكالة عمان. اللون الخارجي رمادي والداخلي بيج مخمل.",
    features: [
        "تشغيل بصمة",
        "حساسات أمامية وخلفية",
        "كاميرا خلفية",
        "شاشة أمامية",
        "تحكم ستيرنج",
        "مانع الانزلاق",
        "تكييف خلفي مركزي",
        "عداد ديجيتال",
        "Auto Hold",
        "دبل إلكتروني",
        "مقاعد خلفية 7 ركاب",
        "العديد من المواصفات"
    ],
    available: true
},

];