import type { Locale } from "@/lib/i18n";
import type { PhotoKey } from "@/lib/images";

export type ExperienceItem = {
  title: string;
  company: string;
  date: string;
  track: "maintenance" | "sales";
  image: PhotoKey;
  current?: boolean;
  duties: string[];
};

export type ServiceItem = {
  title: string;
  text: string;
  image: PhotoKey;
};

type EducationItem = {
  title: string;
  details: string;
  years: string;
};

type Stat = { value: string; label: string };

export type PortfolioDictionary = {
  direction: "rtl" | "ltr";
  otherLanguageLabel: string;
  name: string;
  shortName: string;
  role: string;
  summary: string;
  phone: string;
  email: string;
  location: string;
  cvFile: string;
  hero: {
    availability: string;
    imageAlt: string;
    cvButton: string;
    whatsappButton: string;
    stats: Stat[];
  };
  nav: {
    about: string;
    services: string;
    experience: string;
    education: string;
    contact: string;
  };
  sections: {
    aboutKicker: string;
    aboutTitle: string;
    aboutText: string;
    highlightTitle: string;
    highlightText: string;
    skillsTitle: string;
    servicesKicker: string;
    servicesTitle: string;
    brandsLabel: string;
    motorcyclesBrand: string;
    experienceKicker: string;
    experienceTitle: string;
    trackLabels: Record<ExperienceItem["track"], string>;
    currentLabel: string;
    educationKicker: string;
    educationTitle: string;
    contactKicker: string;
    contactTitle: string;
    contactText: string;
    phoneLabel: string;
    emailLabel: string;
    locationLabel: string;
  };
  skills: string[];
  services: ServiceItem[];
  experiences: ExperienceItem[];
  education: EducationItem[];
  footer: {
    copyright: string;
    note: string;
    photosCredit: string;
  };
};

const phone = "01279156288";
const email = "kiromoka67@gmail.com";

export const brands = ["Kia", "Hyundai", "BMW", "Mercedes-Benz"];

export const portfolioContent: Record<Locale, PortfolioDictionary> = {
  ar: {
    direction: "rtl",
    otherLanguageLabel: "EN",
    name: "كيرلس مقبل موريس عبدالنور",
    shortName: "كيرلس مقبل",
    role: "فني ميكانيكا وصيانة سيارات",
    summary:
      "خبرة عملية في صيانة وإصلاح السيارات والموتوسيكلات اليابانية، وبيع قطع الغيار الجديدة والمستعملة. التزام، سرعة تعلم، وشغف بالدقة في العمل.",
    phone,
    email,
    location: "القاهرة، مصر",
    cvFile: "/cv/Kirolos_Moqbel_CV_AR.pdf",
    hero: {
      availability: "متاح للعمل بدوام كامل",
      imageAlt: "فني يفحص محرك سيارة داخل مركز صيانة",
      cvButton: "تحميل السيرة الذاتية",
      whatsappButton: "تواصل عبر واتساب",
      stats: [
        { value: "2013", label: "في مجال السيارات منذ" },
        { value: "4", label: "أماكن عمل" },
        { value: "+4", label: "علامات سيارات" },
        { value: "2", label: "مسارات: صيانة وقطع غيار" },
      ],
    },
    nav: {
      about: "نبذة",
      services: "ماذا أقدم",
      experience: "الخبرات",
      education: "المؤهلات",
      contact: "تواصل",
    },
    sections: {
      aboutKicker: "من أنا",
      aboutTitle: "فني يفهم السيارة والعميل معًا",
      aboutText:
        "فني ميكانيكا وصيانة سيارات بخبرة عملية في صيانة وإصلاح السيارات والموتوسيكلات اليابانية، إلى جانب خبرة قوية في مبيعات قطع الغيار الجديدة والمستعملة. لدي معرفة جيدة بالصيانة السريعة، تغيير الزيوت والفلاتر، تربيط العفشة، واستبدال الأجزاء الميكانيكية، مع التزام كامل بالجودة والدقة.",
      highlightTitle: "التزام وسرعة تعلم",
      highlightText:
        "خبرة مزدوجة بين الصيانة الميدانية ومبيعات قطع الغيار منحتني نظرة شاملة لاحتياجات السيارة والعميل. أعمل بكفاءة تحت الضغط وأجيد التعاون مع فرق العمل.",
      skillsTitle: "المهارات الأساسية",
      servicesKicker: "ماذا أقدم",
      servicesTitle: "شغل ورشة حقيقي",
      brandsLabel: "علامات عملت عليها",
      motorcyclesBrand: "موتوسيكلات يابانية",
      experienceKicker: "المسيرة المهنية",
      experienceTitle: "الخبرات المهنية",
      trackLabels: { maintenance: "صيانة", sales: "قطع غيار" },
      currentLabel: "حاليًا",
      educationKicker: "التعليم",
      educationTitle: "المؤهلات الدراسية",
      contactKicker: "تواصل",
      contactTitle: "جاهز للانضمام لفريقك",
      contactText:
        "متاح للعمل بدوام كامل في مراكز الصيانة أو وكالات السيارات، بخبرة حقيقية في Kia وHyundai وBMW وMercedes والموتوسيكلات اليابانية.",
      phoneLabel: "واتساب / هاتف",
      emailLabel: "البريد الإلكتروني",
      locationLabel: "الموقع",
    },
    skills: [
      "صيانة سريعة ودورية",
      "تغيير الزيت والفلاتر",
      "تربيط العفشة",
      "تشخيص أعطال ميكانيكية",
      "استبدال الأجزاء",
      "قطع غيار (جديد/مستعمل)",
      "خدمة العملاء والمبيعات",
      "تحمل ضغط العمل",
      "العمل الجماعي",
    ],
    services: [
      {
        title: "صيانة سريعة ودورية",
        text: "تغيير الزيت والفلاتر والفحص الدوري وفق جداول الصيانة لكل طراز.",
        image: "oilChange",
      },
      {
        title: "العفشة والفرامل",
        text: "تربيط العفشة، فحص المساعدين والجلب، واستبدال الأجزاء التالفة.",
        image: "serviceCenter",
      },
      {
        title: "تشخيص واستبدال الأجزاء",
        text: "تحديد سبب العطل بدقة واستبدال الأجزاء الميكانيكية بالعدة المناسبة.",
        image: "toolbox",
      },
      {
        title: "موتوسيكلات يابانية",
        text: "صيانة وإصلاح الأعطال البسيطة والمتوسطة ورفع كفاءة المحرك.",
        image: "motorcycle",
      },
    ],
    experiences: [
      {
        title: "RBG Garage",
        company: "مركز صيانة وإصلاح موتوسيكلات يابانية - فني صيانة",
        date: "يوليو 2025 - حتى الآن",
        track: "maintenance",
        image: "motorcycle",
        current: true,
        duties: [
          "تنفيذ أعمال الصيانة السريعة وإصلاح الأعطال البسيطة والمتوسطة.",
          "تغيير واستبدال الأجزاء التالفة في الموتوسيكلات اليابانية.",
          "متابعة أعمال الصيانة الدورية ورفع كفاءة المحركات.",
        ],
      },
      {
        title: "محل قطع غيار مرسيدس",
        company: "مبيعات - قطع غيار جديدة ومستعملة",
        date: "فبراير 2022 - مايو 2025",
        track: "sales",
        image: "partsTools",
        duties: [
          "بيع قطع غيار سيارات مرسيدس (جديد ومستعمل).",
          "التعامل المباشر مع العملاء لتحديد القطعة المناسبة حسب الطراز.",
          "متابعة الطلبات والمخزون وتحسين تجربة العميل.",
        ],
      },
      {
        title: "BMW Sells - قطع غيار BMW",
        company: "مبيعات قطع غيار جديدة (إجازات صيفية)",
        date: "2013 - 2021",
        track: "sales",
        image: "brakeSuspension",
        duties: [
          "بيع قطع غيار السيارات الجديدة لعملاء BMW.",
          "التعامل مع العملاء وتحديد احتياجاتهم بدقة.",
          "المساعدة في اختيار القطع المناسبة ومتابعة المخزون.",
        ],
      },
      {
        title: "Modern Automotive Services",
        company: "مركز خدمة معتمد لصيانة Kia & Hyundai (معتمد من غبور)",
        date: "2015 - 2017",
        track: "maintenance",
        image: "workshop",
        duties: [
          "التدريب العملي بنظام التعليم المزدوج أثناء الدراسة وفي الإجازات الصيفية.",
          "المساعدة في أعمال الصيانة والإصلاح الشامل.",
          "تنفيذ الصيانة السريعة، تربيط العفشة، وتغيير الزيت والفلاتر.",
          "المشاركة في الفحص والصيانة الدورية للسيارات.",
        ],
      },
    ],
    education: [
      {
        title: "كلية التكنولوجيا والتعليم الصناعي - جامعة حلوان",
        details: "دراسة جامعية مع خبرات عملية متراكمة",
        years: "2019 - الآن",
      },
      {
        title: "المعهد الفني الصناعي - بنها",
        details: "دراسة سنتين - تخصص صناعي",
        years: "2017 - 2019",
      },
      {
        title: "دبلوم فني صناعي (نظام 3 سنوات)",
        details: "المدرسة الثانوية الفنية المشتركة - مبارك كول (تعليم مزدوج)",
        years: "2014 - 2017",
      },
    ],
    footer: {
      copyright: "© 2026 كيرلس مقبل موريس عبدالنور",
      note: "الخبرة والمصداقية في عالم الميكانيكا وقطع الغيار",
      photosCredit: "صور الورشة من Unsplash:",
    },
  },
  en: {
    direction: "ltr",
    otherLanguageLabel: "ع",
    name: "Kirolos Moqbel Morris Abdelnour",
    shortName: "Kirolos Moqbel",
    role: "Automotive Mechanic & Maintenance Technician",
    summary:
      "Hands-on experience maintaining and repairing cars and Japanese motorcycles, plus selling new and used spare parts. Committed, fast learner, and detail-focused.",
    phone,
    email,
    location: "Cairo, Egypt",
    cvFile: "/cv/Kirolos_Moqbel_CV_EN.pdf",
    hero: {
      availability: "Available for full-time work",
      imageAlt: "Technician inspecting a car engine inside a service workshop",
      cvButton: "Download CV",
      whatsappButton: "Chat on WhatsApp",
      stats: [
        { value: "2013", label: "In the automotive field since" },
        { value: "4", label: "Workplaces" },
        { value: "4+", label: "Major car brands" },
        { value: "2", label: "Tracks: service & parts" },
      ],
    },
    nav: {
      about: "About",
      services: "Services",
      experience: "Experience",
      education: "Education",
      contact: "Contact",
    },
    sections: {
      aboutKicker: "About me",
      aboutTitle: "A technician who understands both the car and the customer",
      aboutText:
        "Automotive maintenance technician with practical experience servicing and repairing cars and Japanese motorcycles, along with a strong background in new and used spare parts sales. Skilled in quick service, oil and filter changes, suspension work, and replacing mechanical parts, with full commitment to quality and precision.",
      highlightTitle: "Committed and fast learner",
      highlightText:
        "Combining field maintenance with spare parts sales gave me a complete view of both vehicle needs and customer expectations. I perform well under pressure and work effectively in teams.",
      skillsTitle: "Core skills",
      servicesKicker: "What I do",
      servicesTitle: "Real workshop experience",
      brandsLabel: "Brands I've worked with",
      motorcyclesBrand: "Japanese motorcycles",
      experienceKicker: "Career",
      experienceTitle: "Professional experience",
      trackLabels: { maintenance: "Maintenance", sales: "Spare parts" },
      currentLabel: "Current",
      educationKicker: "Education",
      educationTitle: "Qualifications",
      contactKicker: "Contact",
      contactTitle: "Ready to join your team",
      contactText:
        "Available for full-time roles at service centers or dealerships, with proven experience on Kia, Hyundai, BMW, Mercedes, and Japanese motorcycles.",
      phoneLabel: "WhatsApp / Phone",
      emailLabel: "Email",
      locationLabel: "Location",
    },
    skills: [
      "Quick & periodic maintenance",
      "Oil & filter changes",
      "Suspension tightening",
      "Mechanical fault diagnosis",
      "Part replacement",
      "Spare parts (new/used)",
      "Customer service & sales",
      "Working under pressure",
      "Teamwork",
    ],
    services: [
      {
        title: "Quick & periodic service",
        text: "Oil and filter changes and scheduled inspections following each model's service plan.",
        image: "oilChange",
      },
      {
        title: "Suspension & brakes",
        text: "Suspension tightening, checking shocks and bushings, and replacing worn parts.",
        image: "serviceCenter",
      },
      {
        title: "Diagnosis & part replacement",
        text: "Pinpointing the root cause of faults and replacing mechanical parts with the right tools.",
        image: "toolbox",
      },
      {
        title: "Japanese motorcycles",
        text: "Servicing, fixing minor to medium faults, and improving engine performance.",
        image: "motorcycle",
      },
    ],
    experiences: [
      {
        title: "RBG Garage",
        company: "Japanese motorcycle service center · Technician",
        date: "Jul 2025 – Present",
        track: "maintenance",
        image: "motorcycle",
        current: true,
        duties: [
          "Perform quick service and fix minor to medium faults.",
          "Replace damaged parts on Japanese motorcycles.",
          "Follow periodic maintenance plans to improve engine performance.",
        ],
      },
      {
        title: "Mercedes Spare Parts Shop",
        company: "Sales · New and used spare parts",
        date: "Feb 2022 – May 2025",
        track: "sales",
        image: "partsTools",
        duties: [
          "Sold new and used Mercedes spare parts.",
          "Worked directly with customers to match parts to the exact model.",
          "Tracked orders and stock to improve the customer experience.",
        ],
      },
      {
        title: "BMW Sells – BMW Spare Parts",
        company: "New spare parts sales (summer seasons)",
        date: "2013 – 2021",
        track: "sales",
        image: "brakeSuspension",
        duties: [
          "Sold new BMW spare parts to customers.",
          "Identified each customer's exact part requirements.",
          "Helped choose suitable parts and followed up on inventory.",
        ],
      },
      {
        title: "Modern Automotive Services",
        company: "Authorized Kia & Hyundai service center (GB Auto)",
        date: "2015 – 2017",
        track: "maintenance",
        image: "workshop",
        duties: [
          "Dual-education practical training during school terms and summers.",
          "Supported technicians in comprehensive maintenance and repair.",
          "Performed quick service, suspension work, and oil/filter changes.",
          "Took part in scheduled vehicle inspections and maintenance.",
        ],
      },
    ],
    education: [
      {
        title: "Faculty of Technology and Industrial Education – Helwan University",
        details: "University studies alongside ongoing practical experience",
        years: "2019 – Present",
      },
      {
        title: "Benha Technical Industrial Institute",
        details: "Two-year industrial program",
        years: "2017 – 2019",
      },
      {
        title: "Industrial Technical Diploma (3-year system)",
        details: "Mubarak Kohl Technical School (dual education)",
        years: "2014 – 2017",
      },
    ],
    footer: {
      copyright: "© 2026 Kirolos Moqbel Morris Abdelnour",
      note: "Real field experience and trusted mechanical service",
      photosCredit: "Workshop photos via Unsplash:",
    },
  },
};
