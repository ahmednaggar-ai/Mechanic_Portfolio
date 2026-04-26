import type { Locale } from "@/lib/i18n";

export type ExperienceItem = {
  title: string;
  company: string;
  date: string;
  duties: string[];
};

type EducationItem = {
  title: string;
  details: string;
};

export type PortfolioDictionary = {
  direction: "rtl" | "ltr";
  languageLabel: string;
  otherLanguageLabel: string;
  name: string;
  role: string;
  summary: string;
  phone: string;
  email: string;
  location: string;
  cvFile: string;
  hero: {
    trustPoints: string[];
    statYearsLabel: string;
    statBrandsLabel: string;
    statTracksLabel: string;
    cvButton: string;
  };
  nav: {
    about: string;
    experience: string;
    education: string;
    contact: string;
  };
  sections: {
    aboutTitle: string;
    aboutText: string;
    skillsTitle: string;
    experienceTitle: string;
    educationTitle: string;
    highlightTitle: string;
    highlightText: string;
    contactTitle: string;
    contactText: string;
  };
  skills: string[];
  experiences: ExperienceItem[];
  education: EducationItem[];
  footer: {
    copyright: string;
    note: string;
  };
};

const phone = "01279156288";
const email = "kiromoka67@gmail.com";

export const portfolioContent: Record<Locale, PortfolioDictionary> = {
  ar: {
    direction: "rtl",
    languageLabel: "العربية",
    otherLanguageLabel: "English",
    name: "كيرلس مقبل موريس عبدالنور",
    role: "فني ميكانيكا وصيانة سيارات",
    summary:
      "خبرة عملية في صيانة وإصلاح السيارات والموتوسيكلات اليابانية، وبيع قطع الغيار الجديدة والمستعملة. التزام، سرعة تعلم، وشغف بالدقة في العمل.",
    phone,
    email,
    location: "مصر - القاهرة",
    cvFile: "/Kirlos_Mokbel_CV.docx",
    hero: {
      trustPoints: [
        "خبرة ميدانية حقيقية",
        "صيانة دقيقة وموثوقة",
        "تواصل محترف مع العملاء",
      ],
      statYearsLabel: "سنوات خبرة عملية",
      statBrandsLabel: "علامات سيارات",
      statTracksLabel: "مجالات عمل (صيانة/قطع غيار)",
      cvButton: "تحميل السيرة الذاتية",
    },
    nav: {
      about: "نبذة",
      experience: "الخبرات",
      education: "المؤهلات",
      contact: "تواصل",
    },
    sections: {
      aboutTitle: "نبذة عني",
      aboutText:
        "فني ميكانيكا وصيانة سيارات بخبرة عملية في صيانة وإصلاح السيارات والموتوسيكلات اليابانية، إلى جانب خبرة قوية في مبيعات قطع الغيار الجديدة والمستعملة. لدي معرفة جيدة بالصيانة السريعة، تغيير الزيوت والفلاتر، تربيط العفشة، واستبدال الأجزاء الميكانيكية. خبرة في التعامل مع سيارات Kia, Hyundai, BMW, Mercedes مع التزام كامل بالجودة والدقة.",
      skillsTitle: "المهارات الأساسية",
      experienceTitle: "الخبرات المهنية",
      educationTitle: "المؤهلات الدراسية",
      highlightTitle: "التزام وسرعة تعلم",
      highlightText:
        "خبرة مزدوجة بين الصيانة الميدانية ومبيعات قطع الغيار منحتني نظرة شاملة لاحتياجات السيارة والعميل. أعمل بكفاءة تحت الضغط وأجيد التعاون مع فرق العمل.",
      contactTitle: "تواصل معي بسهولة",
      contactText:
        "متاح للعمل بدوام كامل في مراكز الصيانة أو وكالات السيارات، بخبرة حقيقية في Kia, Hyundai, BMW, Mercedes والموتوسيكلات اليابانية.",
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
    ],
    experiences: [
      {
        title: "Modern Automotive Services",
        company: "مركز خدمة معتمد لصيانة Kia & Hyundai (معتمد من غبور)",
        date: "2015 - 2017",
        duties: [
          "التدريب العملي بنظام التعليم المزدوج أثناء الدراسة وفي الإجازات الصيفية.",
          "المساعدة في أعمال الصيانة والإصلاح الشامل.",
          "تنفيذ الصيانة السريعة، تربيط العفشة، وتغيير الزيت والفلاتر.",
          "المشاركة في الفحص والصيانة الدورية للسيارات.",
        ],
      },
      {
        title: "BMW Sells - قطع غيار BMW",
        company: "مبيعات قطع غيار جديدة (إجازات صيفية)",
        date: "2013 - 2021",
        duties: [
          "بيع قطع غيار السيارات الجديدة لعملاء BMW.",
          "التعامل مع العملاء وتحديد احتياجاتهم بدقة.",
          "المساعدة في اختيار القطع المناسبة ومتابعة المخزون.",
        ],
      },
      {
        title: "محل قطع غيار مرسيدس",
        company: "مبيعات - قطع غيار جديدة ومستعملة",
        date: "فبراير 2022 - مايو 2025",
        duties: [
          "بيع قطع غيار سيارات مرسيدس (جديد ومستعمل).",
          "التعامل المباشر مع العملاء لتحديد القطعة المناسبة حسب الطراز.",
          "متابعة الطلبات والمخزون وتحسين تجربة العميل.",
        ],
      },
      {
        title: "RBG Garage",
        company: "مركز صيانة وإصلاح موتوسيكلات يابانية - فني صيانة",
        date: "يوليو 2025 - حتى الآن",
        duties: [
          "تنفيذ أعمال الصيانة السريعة وإصلاح الأعطال البسيطة والمتوسطة.",
          "تغيير واستبدال الأجزاء التالفة في الموتوسيكلات اليابانية.",
          "متابعة أعمال الصيانة الدورية ورفع كفاءة المحركات.",
        ],
      },
    ],
    education: [
      {
        title: "دبلوم فني صناعي (نظام 3 سنوات)",
        details: "المدرسة الثانوية الفنية المشتركة - مبارك كول (2014 - 2017)",
      },
      {
        title: "المعهد الفني الصناعي - بنها",
        details: "دراسة سنتين (2017 - 2019) - تخصص صناعي",
      },
      {
        title: "كلية التكنولوجيا والتعليم الصناعي - جامعة حلوان",
        details: "من 2019 حتى الآن (خبرات متراكمة)",
      },
    ],
    footer: {
      copyright: "2026 كيرلس مقبل موريس عبدالنور - فني صيانة سيارات",
      note: "الخبرة والمصداقية في عالم الميكانيكا وقطع الغيار",
    },
  },
  en: {
    direction: "ltr",
    languageLabel: "English",
    otherLanguageLabel: "العربية",
    name: "Kirolos Moqbel Morris Abdelnour",
    role: "Automotive Mechanic & Maintenance Technician",
    summary:
      "Hands-on experience in maintaining and repairing cars and Japanese motorcycles, plus selling new and used spare parts. Committed, fast learner, and detail-focused.",
    phone,
    email,
    location: "Cairo, Egypt",
    cvFile: "/Kirlos_Mokbel_CV.docx",
    hero: {
      trustPoints: [
        "Real hands-on field experience",
        "Precise and reliable maintenance",
        "Professional customer handling",
      ],
      statYearsLabel: "Years of practical experience",
      statBrandsLabel: "Major car brands",
      statTracksLabel: "Tracks (maintenance/spare parts)",
      cvButton: "Download CV",
    },
    nav: {
      about: "About",
      experience: "Experience",
      education: "Education",
      contact: "Contact",
    },
    sections: {
      aboutTitle: "About Me",
      aboutText:
        "Automotive maintenance technician with practical experience in servicing and repairing cars and Japanese motorcycles, along with strong background in new and used spare parts sales. Skilled in quick service, oil and filter changes, suspension tightening, and replacing mechanical parts. Experienced with Kia, Hyundai, BMW, and Mercedes.",
      skillsTitle: "Core Skills",
      experienceTitle: "Professional Experience",
      educationTitle: "Education",
      highlightTitle: "Committed and Fast Learner",
      highlightText:
        "The mix of field maintenance and spare parts sales gave me a complete view of both vehicle needs and customer expectations. I perform well under pressure and work effectively with teams.",
      contactTitle: "Get In Touch",
      contactText:
        "Available for full-time roles at service centers or automotive agencies, with proven experience in Kia, Hyundai, BMW, Mercedes, and Japanese motorcycles.",
    },
    skills: [
      "Quick and periodic maintenance",
      "Oil and filter change",
      "Suspension tightening",
      "Mechanical fault diagnosis",
      "Part replacement",
      "Spare parts (new/used)",
      "Customer service and sales",
      "Work under pressure",
    ],
    experiences: [
      {
        title: "Modern Automotive Services",
        company: "Authorized service center for Kia & Hyundai",
        date: "2015 - 2017",
        duties: [
          "Practical dual-education training during school and summer.",
          "Supported technicians in comprehensive maintenance and repair tasks.",
          "Performed quick service, suspension checks, and oil/filter changes.",
          "Participated in scheduled vehicle inspections and maintenance.",
        ],
      },
      {
        title: "BMW Sells - BMW Spare Parts",
        company: "New spare parts sales (summer seasons)",
        date: "2013 - 2021",
        duties: [
          "Sold new BMW spare parts to customers.",
          "Handled customers and identified the right part requirements.",
          "Helped choose suitable parts and followed inventory.",
        ],
      },
      {
        title: "Mercedes Spare Parts Shop",
        company: "Sales - new and used spare parts",
        date: "Feb 2022 - May 2025",
        duties: [
          "Sold new and used Mercedes spare parts.",
          "Direct customer support to match parts with exact models.",
          "Tracked orders and stock to improve customer experience.",
        ],
      },
      {
        title: "RBG Garage",
        company: "Japanese motorcycles service center - Technician",
        date: "Jul 2025 - Present",
        duties: [
          "Performed quick service and fixed minor to medium issues.",
          "Replaced damaged parts in Japanese motorcycles.",
          "Followed periodic maintenance plans to improve performance.",
        ],
      },
    ],
    education: [
      {
        title: "Industrial Technical Diploma (3-year system)",
        details: "Mubarak Kool Technical School (2014 - 2017)",
      },
      {
        title: "Benha Technical Industrial Institute",
        details: "Two-year industrial studies (2017 - 2019)",
      },
      {
        title: "Faculty of Technology and Industrial Education - Helwan University",
        details: "Since 2019 (ongoing, with accumulated practical experience)",
      },
    ],
    footer: {
      copyright: "2026 Kirolos Moqbel Morris Abdelnour - Automotive Technician",
      note: "Real field experience and trusted mechanical service",
    },
  },
};

