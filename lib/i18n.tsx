"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Locale = "en" | "de" | "fa";

export interface ProjectTranslation {
  title: string;
  badge: string;
  description: string;
  tags: string[];
}

export interface Dictionary {
  dir: "ltr" | "rtl";
  nav: {
    home: string;
    projects: string;
    skills: string;
    contact: string;
  };
  hero: {
    roleBadge: string;
    firstName: string;
    lastName: string;
    fullName: string;
    bio: string;
    viewProjects: string;
    github: string;
    showResume: string;
    yearsExp: string;
    available: string;
    stats: {
      experienceLabel: string;
      experienceValue: string;
      specialtyLabel: string;
      specialtyValue: string;
      availabilityLabel: string;
      availabilityValue: string;
    };
    coreStackLabel: string;
  };
  projects: {
    sectionBadge: string;
    heading: string;
    subheading: string;
    filters: {
      all: string;
      global: string;
      platforms: string;
    };
    liveStatus: string;
    visitWebsite: string;
    viewMore: string;
    allProjectsHeading: string;
    allProjectsSubheading: string;
    backHome: string;
    items: Record<string, ProjectTranslation>;
  };
  skills: {
    badge: string;
    heading: string;
    subheading: string;
    backHome: string;
    categories: {
      title: string;
      description: string;
      skills: string[];
    }[];
  };
  contact: {
    badge: string;
    heading: string;
    subheading: string;
    backHome: string;
    channels: {
      phoneLabel: string;
      phoneSub: string;
      telegramLabel: string;
      telegramSub: string;
      linkedinLabel: string;
      linkedinSub: string;
      emailLabel: string;
      emailSub: string;
    };
    officeTitle: string;
    officeRegion: string;
    coordsCopied: string;
    getDirections: string;
    openMaps: string;
    appointmentNote: string;
  };
  footer: {
    mottoLine1: string;
    mottoLine2: string;
    copyPrompt: string;
    copiedFeedback: string;
    stayInTouchTitle: string;
    stayInTouchDesc: string;
    emailPlaceholder: string;
    subscribeBtn: string;
    sentBtn: string;
    columns: {
      navigation: string;
      expertise: string;
      socials: string;
      directContact: string;
    };
    links: {
      home: string;
      projects: string;
      skillsResume: string;
      contact: string;
      fullstackSystems: string;
      nextjsReact: string;
      nestjsNode: string;
      postgresCloud: string;
      directEmail: string;
      officeMap: string;
      availableForWork: string;
    };
    roleCopyright: string;
    craftedWith: string;
    hostedBy: string;
  };
  dock: {
    directMessage: string;
    callNow: string;
  };
}

export const dictionaries: Record<Locale, Dictionary> = {
  en: {
    dir: "ltr",
    nav: {
      home: "Home",
      projects: "Projects",
      skills: "Skills",
      contact: "Contact",
    },
    hero: {
      roleBadge: "Software Engineer · Fullstack Specialist",
      firstName: "Misaq",
      lastName: "Babakhani",
      fullName: "Misaq Babakhani",
      bio: "Fullstack Specialist with 7+ years of experience building fast, scalable architectures and polished web applications — from clean APIs to production-grade interfaces.",
      viewProjects: "View projects",
      github: "GitHub",
      showResume: "Show Resume",
      yearsExp: "7+ Years Experience",
      available: "Available",
      stats: {
        experienceLabel: "Experience",
        experienceValue: "7+ Years",
        specialtyLabel: "Specialty",
        specialtyValue: "Fullstack Engineering",
        availabilityLabel: "Availability",
        availabilityValue: "Open to work",
      },
      coreStackLabel: "[ Technologies & Core Stack ]",
    },
    projects: {
      sectionBadge: "Selected Production Works",
      heading: "Engineered for real-world impact",
      subheading:
        "A curated selection of international B2B platforms, SaaS systems, e-commerce stores, and custom web applications shipped to production.",
      filters: {
        all: "All Works (8)",
        global: "International & B2B",
        platforms: "SaaS, E-Commerce & Apps",
      },
      liveStatus: "Live in Production",
      visitWebsite: "Visit Website",
      viewMore: "View More Projects",
      allProjectsHeading: "All Projects",
      allProjectsSubheading:
        "Complete archive of international B2B portals, SaaS platforms, e-commerce stores, and bespoke web systems.",
      backHome: "Back to Home",
      items: {
        ecrano: {
          title: "Ecrano Platform",
          badge: "AdTech SaaS · Interactive GIS",
          description:
            "Smart Out-of-Home (OOH) advertising automation & reservation SaaS featuring live interactive billboard maps, availability calendars, instant pricing quotes, and AI assistance.",
          tags: ["Interactive GIS Map", "SaaS Automation", "Fullstack", "AI Assistant"],
        },
        "schmitz-global": {
          title: "SCHMITZ Global",
          badge: "International Trade · Supply Chain",
          description:
            "Trilingual (TR/EN/DE) international trade and supply-chain platform connecting global industrial enterprises with strategic sourcing, machinery, and cross-border logistics.",
          tags: ["Next.js", "Trilingual (TR/EN/DE)", "Global B2B", "Supply Chain"],
        },
        bastex: {
          title: "Bastex Textile",
          badge: "International B2B · Turkey",
          description:
            "Multilingual B2B sourcing platform for a leading Turkish textile factory specializing in premium cotton supply and ethical fabric production for global fashion brands.",
          tags: ["Next.js", "Multilingual (i18n)", "B2B Sourcing", "Technical SEO"],
        },
        izhab: {
          title: "IZHAB Trading",
          badge: "Industrial B2B · International",
          description:
            "International trading and equipment sourcing portal connecting global enterprises with industrial machinery, pump systems, and verified power-generation manufacturers.",
          tags: ["Fullstack", "Multilingual (i18n)", "Enterprise UI", "Fast SSR"],
        },
        "walmart-mussel": {
          title: "Walmart Mussel Co.",
          badge: "Heritage Manufacturing · Germany",
          description:
            "Digital flagship for a German sustainable wool tops manufacturer operating a 94% wind-powered mill with ethical sourcing and supply-chain traceability.",
          tags: ["Next.js", "Multilingual (i18n)", "Brand Flagship", "Performance"],
        },
        "smart-electric": {
          title: "Smart Electric",
          badge: "E-Commerce · Smart Home",
          description:
            "Full-featured online store offering smart home automation hardware, modern electrical and lighting systems, and enterprise networking equipment.",
          tags: ["E-Commerce", "Product Catalog", "Fullstack", "Search & Filters"],
        },
        "dr-motaghedi": {
          title: "Dr. Babak Motaghedi",
          badge: "Healthcare · Medical Brand",
          description:
            "High-trust digital clinic and patient consultation platform for a board-certified plastic and reconstructive surgeon, including smart booking and AI assistant.",
          tags: ["Healthcare Web", "Custom UI/UX", "SEO Optimized", "AI Assistant"],
        },
        totoroo: {
          title: "Totoroo Restaurant",
          badge: "Hospitality · Online Ordering",
          description:
            "Interactive digital menu and online ordering web app for an authentic Japanese restaurant specializing in handcrafted ramen, udon, sushi, and mochi.",
          tags: ["Online Ordering", "Interactive Menu", "Motion UI", "Modern Web"],
        },
      },
    },
    skills: {
      badge: "Resume & Technical Capabilities",
      heading: "Skills & Experience",
      subheading:
        "7+ years as a Software Engineer & Fullstack Specialist — architecting resilient backends and high-craft web interfaces.",
      backHome: "Back to Home",
      categories: [
        {
          title: "Frontend Engineering",
          description:
            "Crafting fast, accessible, and interactive user interfaces with modern React architectures.",
          skills: [
            "Next.js (App Router)",
            "React 19",
            "TypeScript",
            "Tailwind CSS",
            "shadcn/ui",
            "Framer Motion",
            "State Management",
          ],
        },
        {
          title: "Backend & Architecture",
          description:
            "Designing scalable microservices, modular monoliths, and high-throughput APIs.",
          skills: [
            "NestJS",
            "Node.js",
            "REST & GraphQL",
            "WebSockets",
            "Clean Architecture",
            "Authentication & RBAC",
            "System Design",
          ],
        },
        {
          title: "Data & Infrastructure",
          description:
            "Reliable data modeling, caching layers, and automated cloud deployments.",
          skills: [
            "PostgreSQL",
            "Redis",
            "Prisma / TypeORM",
            "Docker",
            "CI/CD Pipelines",
            "Linux & Nginx",
            "Vercel & Cloud",
          ],
        },
        {
          title: "Engineering Leadership",
          description:
            "7+ years shipping end-to-end products from architecture to production.",
          skills: [
            "Fullstack Product Delivery",
            "Performance Optimization",
            "Code Review & Mentoring",
            "Agile Collaboration",
            "Technical Discovery",
          ],
        },
      ],
    },
    contact: {
      badge: "Direct Channels & Office Location",
      heading: "Get in Touch",
      subheading:
        "Have a product idea, enterprise platform, or fullstack system in mind? Reach out directly or visit my office.",
      backHome: "Back to Home",
      channels: {
        phoneLabel: "Direct Phone",
        phoneSub: "Available for calls & WhatsApp",
        telegramLabel: "Telegram",
        telegramSub: "Fastest direct messaging",
        linkedinLabel: "LinkedIn",
        linkedinSub: "Professional network & profile",
        emailLabel: "Email Address",
        emailSub: "Project briefs & inquiries",
      },
      officeTitle: "Office Location",
      officeRegion: "Tehran Province · Damavand",
      coordsCopied: "Coordinates Copied",
      getDirections: "Get Directions",
      openMaps: "Open Maps",
      appointmentNote: "In-person meetings available by prior appointment",
    },
    footer: {
      mottoLine1: "Dream big. Engineer bold.",
      mottoLine2: "Build what moves the world.",
      copyPrompt: "[ Click to Copy Email · Let's Build Together ]",
      copiedFeedback: "[ misaqbabakhani777@gmail.com Copied ✓ ]",
      stayInTouchTitle: "Want to stay in touch?",
      stayInTouchDesc:
        "Drop your email to start a conversation about your next product, architecture, or fullstack project.",
      emailPlaceholder: "ENTER YOUR E-MAIL",
      subscribeBtn: "Connect",
      sentBtn: "Sent",
      columns: {
        navigation: "Navigation",
        expertise: "Expertise",
        socials: "Socials",
        directContact: "Direct Contact",
      },
      links: {
        home: "Home",
        projects: "Projects",
        skillsResume: "Skills & Resume",
        contact: "Contact",
        fullstackSystems: "Fullstack Systems",
        nextjsReact: "Next.js & React",
        nestjsNode: "NestJS & Node.js",
        postgresCloud: "PostgreSQL & Cloud",
        directEmail: "Direct Email",
        officeMap: "Office Location & Map",
        availableForWork: "Available for Work",
      },
      roleCopyright: "Software Engineer & Fullstack Specialist",
      craftedWith: "Crafted with",
      hostedBy: "Hosted by",
    },
    dock: {
      directMessage: "Direct Message",
      callNow: "Call Directly Now",
    },
  },

  de: {
    dir: "ltr",
    nav: {
      home: "Startseite",
      projects: "Projekte",
      skills: "Kompetenzen",
      contact: "Kontakt",
    },
    hero: {
      roleBadge: "Software-Ingenieur · Fullstack-Spezialist",
      firstName: "Misaq",
      lastName: "Babakhani",
      fullName: "Misaq Babakhani",
      bio: "Fullstack-Spezialist mit über 7 Jahren Erfahrung in der Entwicklung schneller, skalierbarer Architekturen und moderner Webanwendungen — von sauberen APIs bis zu produktionsreifen Interfaces.",
      viewProjects: "Projekte ansehen",
      github: "GitHub",
      showResume: "Lebenslauf ansehen",
      yearsExp: "7+ Jahre Erfahrung",
      available: "Verfügbar",
      stats: {
        experienceLabel: "Erfahrung",
        experienceValue: "7+ Jahre",
        specialtyLabel: "Fokus",
        specialtyValue: "Fullstack-Engineering",
        availabilityLabel: "Status",
        availabilityValue: "Offen für Projekte",
      },
      coreStackLabel: "[ Technologien & Kern-Stack ]",
    },
    projects: {
      sectionBadge: "Ausgewählte Produktionsprojekte",
      heading: "Entwickelt für echten Mehrwert",
      subheading:
        "Eine kuratierte Auswahl an internationalen B2B-Plattformen, SaaS-Systemen, E-Commerce-Shops und maßgeschneiderten Webanwendungen im Produktiveinsatz.",
      filters: {
        all: "Alle Projekte (8)",
        global: "International & B2B",
        platforms: "SaaS, E-Commerce & Apps",
      },
      liveStatus: "Live in Produktion",
      visitWebsite: "Website besuchen",
      viewMore: "Mehr Projekte ansehen",
      allProjectsHeading: "Alle Projekte",
      allProjectsSubheading:
        "Vollständiges Archiv internationaler B2B-Portale, SaaS-Plattformen, E-Commerce-Shops und individueller Websysteme.",
      backHome: "Zurück zur Startseite",
      items: {
        ecrano: {
          title: "Ecrano Plattform",
          badge: "AdTech SaaS · Interaktives GIS",
          description:
            "Intelligente SaaS-Plattform für Außenwerbung (OOH) mit interaktiver Live-Werbetafelkarte, Verfügbarkeitskalender, Sofort-Angeboten und KI-Assistent.",
          tags: ["Interaktive GIS-Karte", "SaaS-Automatisierung", "Fullstack", "KI-Assistent"],
        },
        "schmitz-global": {
          title: "SCHMITZ Global",
          badge: "Internationaler Handel · Supply Chain",
          description:
            "Dreisprachige (TR/EN/DE) Handels- und Lieferkettenplattform für strategische Beschaffung, Industriemaschinen und grenzüberschreitende Logistik.",
          tags: ["Next.js", "Dreisprachig (TR/EN/DE)", "Global B2B", "Supply Chain"],
        },
        bastex: {
          title: "Bastex Textile",
          badge: "Internationales B2B · Türkei",
          description:
            "Mehrsprachige B2B-Sourcing-Plattform für einen führenden türkischen Textilhersteller, spezialisiert auf Premium-Baumwolle und nachhaltige Stoffproduktion.",
          tags: ["Next.js", "Mehrsprachig (i18n)", "B2B-Plattform", "Technisches SEO"],
        },
        izhab: {
          title: "IZHAB Trading",
          badge: "Industrie-B2B · International",
          description:
            "Internationales Handels- und Beschaffungsportal, das globale Unternehmen mit Industriemaschinen, Pumpensystemen und Energieanlagen verbindet.",
          tags: ["Fullstack", "Mehrsprachig (i18n)", "Enterprise UI", "Schnelles SSR"],
        },
        "walmart-mussel": {
          title: "Walmart Mussel Co.",
          badge: "Traditionsunternehmen · Deutschland",
          description:
            "Digitale Markenplattform für einen deutschen Hersteller nachhaltiger Wollkammzüge (seit 1951) mit 94 % windbetriebener Produktion und transparenter Lieferkette.",
          tags: ["Next.js", "Mehrsprachig (EN/DE)", "Marken-Flaggschiff", "Performance"],
        },
        "smart-electric": {
          title: "Smart Electric",
          badge: "E-Commerce · Smart Home",
          description:
            "Umfassender Online-Shop für Smart-Home-Automatisierung, moderne Elektro- und Beleuchtungssysteme sowie professionelle Netzwerktechnik.",
          tags: ["E-Commerce", "Produktkatalog", "Fullstack", "Suche & Filter"],
        },
        "dr-motaghedi": {
          title: "Dr. Babak Motaghedi",
          badge: "Gesundheitswesen · Fachklinik",
          description:
            "Vertrauenswürdige digitale Klinik- und Beratungsplattform für plastische und rekonstruktive Chirurgie inklusive smarter Terminbuchung und KI-Assistent.",
          tags: ["Medical Web", "Individuelles UI/UX", "SEO-Optimiert", "KI-Assistent"],
        },
        totoroo: {
          title: "Totoroo Restaurant",
          badge: "Gastronomie · Online-Bestellung",
          description:
            "Interaktive digitale Speisekarte und Bestell-Web-App für ein authentisches japanisches Restaurant mit handgemachten Ramen, Udon, Sushi und Mochi.",
          tags: ["Online-Bestellung", "Interaktives Menü", "Motion UI", "Modernes Web"],
        },
      },
    },
    skills: {
      badge: "Lebenslauf & Technische Kompetenzen",
      heading: "Kompetenzen & Erfahrung",
      subheading:
        "Über 7 Jahre Erfahrung als Software-Ingenieur & Fullstack-Spezialist — Architektur robuster Backends und hochwertiger Web-Interfaces.",
      backHome: "Zurück zur Startseite",
      categories: [
        {
          title: "Frontend-Engineering",
          description:
            "Entwicklung schneller, barrierefreier und interaktiver Benutzeroberflächen mit modernen React-Architekturen.",
          skills: [
            "Next.js (App Router)",
            "React 19",
            "TypeScript",
            "Tailwind CSS",
            "shadcn/ui",
            "Framer Motion",
            "State Management",
          ],
        },
        {
          title: "Backend & Architektur",
          description:
            "Konzeption skalierbarer Microservices, modularer Monolithen und hochperformanter APIs.",
          skills: [
            "NestJS",
            "Node.js",
            "REST & GraphQL",
            "WebSockets",
            "Clean Architecture",
            "Authentifizierung & RBAC",
            "Systemdesign",
          ],
        },
        {
          title: "Datenbanken & Infrastruktur",
          description:
            "Zuverlässige Datenmodellierung, Caching-Schichten und automatisierte Cloud-Deployments.",
          skills: [
            "PostgreSQL",
            "Redis",
            "Prisma / TypeORM",
            "Docker",
            "CI/CD-Pipelines",
            "Linux & Nginx",
            "Vercel & Cloud",
          ],
        },
        {
          title: "Engineering & Projektleitung",
          description:
            "Über 7 Jahre End-to-End-Produktentwicklung von der Architektur bis zum Live-Betrieb.",
          skills: [
            "Fullstack-Produktentwicklung",
            "Performance-Optimierung",
            "Code-Reviews & Mentoring",
            "Agile Zusammenarbeit",
            "Technische Konzeption",
          ],
        },
      ],
    },
    contact: {
      badge: "Direktkontakt & Bürostandort",
      heading: "Kontakt aufnehmen",
      subheading:
        "Planen Sie ein neues digitales Produkt, eine Unternehmensplattform oder ein Fullstack-System? Kontaktieren Sie mich direkt oder besuchen Sie mein Büro.",
      backHome: "Zurück zur Startseite",
      channels: {
        phoneLabel: "Direkttelefon",
        phoneSub: "Erreichbar für Anrufe & WhatsApp",
        telegramLabel: "Telegram",
        telegramSub: "Schnellster Direktkontakt",
        linkedinLabel: "LinkedIn",
        linkedinSub: "Berufliches Netzwerk & Profil",
        emailLabel: "E-Mail-Adresse",
        emailSub: "Projektanfragen & Kooperationen",
      },
      officeTitle: "Bürostandort",
      officeRegion: "Provinz Teheran · Damavand",
      coordsCopied: "Koordinaten kopiert",
      getDirections: "Route planen",
      openMaps: "In Maps öffnen",
      appointmentNote: "Persönliche Termine nach vorheriger Vereinbarung möglich",
    },
    footer: {
      mottoLine1: "Groß träumen. Mutig entwickeln.",
      mottoLine2: "Systeme bauen, die bewegen.",
      copyPrompt: "[ Klicken zum E-Mail-Kopieren · Gemeinsam starten ]",
      copiedFeedback: "[ misaqbabakhani777@gmail.com Kopiert ✓ ]",
      stayInTouchTitle: "In Kontakt bleiben?",
      stayInTouchDesc:
        "Hinterlassen Sie Ihre E-Mail, um über Ihr nächstes Produkt, Ihre Architektur oder ein Fullstack-Projekt zu sprechen.",
      emailPlaceholder: "IHRE E-MAIL-ADRESSE",
      subscribeBtn: "Senden",
      sentBtn: "Gesendet",
      columns: {
        navigation: "Navigation",
        expertise: "Expertise",
        socials: "Netzwerke",
        directContact: "Direktkontakt",
      },
      links: {
        home: "Startseite",
        projects: "Projekte",
        skillsResume: "Kompetenzen & CV",
        contact: "Kontakt",
        fullstackSystems: "Fullstack-Systeme",
        nextjsReact: "Next.js & React",
        nestjsNode: "NestJS & Node.js",
        postgresCloud: "PostgreSQL & Cloud",
        directEmail: "Direkte E-Mail",
        officeMap: "Bürostandort & Karte",
        availableForWork: "Verfügbar für Projekte",
      },
      roleCopyright: "Software-Ingenieur & Fullstack-Spezialist",
      craftedWith: "Entwickelt mit",
      hostedBy: "Gehostet auf",
    },
    dock: {
      directMessage: "Direktnachricht",
      callNow: "Jetzt direkt anrufen",
    },
  },

  fa: {
    dir: "rtl",
    nav: {
      home: "صفحه اصلی",
      projects: "نمونه‌کارها",
      skills: "مهارت‌ها",
      contact: "تماس با من",
    },
    hero: {
      roleBadge: "مهندس نرم‌افزار · متخصص فول‌استک",
      firstName: "میثاق",
      lastName: "باباخانی",
      fullName: "میثاق باباخانی",
      bio: "متخصص فول‌استک با بیش از ۷ سال تجربه در معماری سیستم‌های مقیاس‌پذیر و توسعه وب‌اپلیکیشن‌های مدرن و سریع — از طراحی APIهای تمیز تا رابط‌های کاربری سطح پروداکشن.",
      viewProjects: "مشاهده نمونه‌کارها",
      github: "گیت‌هاب",
      showResume: "مشاهده رزومه",
      yearsExp: "۷+ سال تجربه تخصصی",
      available: "آماده همکاری",
      stats: {
        experienceLabel: "سابقه کاری",
        experienceValue: "۷+ سال",
        specialtyLabel: "تخصص اصلی",
        specialtyValue: "مهندسی فول‌استک",
        availabilityLabel: "وضعیت همکاری",
        availabilityValue: "پذیرش پروژه جدید",
      },
      coreStackLabel: "[ تکنولوژی‌ها و استک اصلی ]",
    },
    projects: {
      sectionBadge: "گزیده پروژه‌های اجرایی",
      heading: "مهندسی‌شده برای نتایج واقعی",
      subheading:
        "مجموعه‌ای از پلتفرم‌های بین‌المللی B2B، سامانه‌های SaaS، فروشگاه‌های اینترنتی و وب‌اپلیکیشن‌های اختصاصی در حال اجرا.",
      filters: {
        all: "همه پروژه‌ها (۸)",
        global: "بین‌المللی و B2B",
        platforms: "پلتفرم، فروشگاهی و SaaS",
      },
      liveStatus: "فعال و در حال اجرا",
      visitWebsite: "مشاهده وب‌سایت",
      viewMore: "مشاهده پروژه‌های بیشتر",
      allProjectsHeading: "همه پروژه‌ها",
      allProjectsSubheading:
        "آرشیو کامل پلتفرم‌های بین‌المللی B2B، سامانه‌های SaaS، فروشگاه‌های آنلاین و وب‌اپلیکیشن‌های اختصاصی.",
      backHome: "بازگشت به صفحه اصلی",
      items: {
        ecrano: {
          title: "پلتفرم اکرانو (Ecrano)",
          badge: "پلتفرم SaaS تبلیغات · نقشه زنده GIS",
          description:
            "سامانه هوشمند اتوماسیون فروش و رزرواسیون تبلیغات محیطی (OOH) با نقشه زنده سازه‌های شهری، تقویم اکران، استعلام آنی قیمت و دستیار هوشمند.",
          tags: ["نقشه تعاملی GIS", "اتوماسیون SaaS", "فول‌استک", "هوش مصنوعی"],
        },
        "schmitz-global": {
          title: "SCHMITZ Global",
          badge: "تجارت بین‌الملل و زنجیره تامین",
          description:
            "پلتفرم سه‌زبانه (ترکی/انگلیسی/آلمانی) بازرگانی بین‌المللی و هماهنگی زنجیره تامین برای اتصال صنایع جهانی به تامین‌کنندگان استراتژیک و لجستیک.",
          tags: ["Next.js", "سه‌زبانه (TR/EN/DE)", "B2B بین‌المللی", "زنجیره تامین"],
        },
        bastex: {
          title: "نساجی Bastex",
          badge: "پلتفرم B2B بین‌المللی · ترکیه",
          description:
            "پلتفرم چندزبانه تامین و صادرات پارچه و نخ پنبه برای کارخانه پیشرو نساجی در ترکیه جهت همکاری با برندهای جهانی پوشاک.",
          tags: ["Next.js", "چندزبانه (i18n)", "پلتفرم B2B", "سئو تکنیکال"],
        },
        izhab: {
          title: "بازرگانی صنعتی IZHAB",
          badge: "تامین تجهیزات صنعتی · بین‌المللی",
          description:
            "پورتال بازرگانی و تامین ماشین‌آلات صنعتی، سیستم‌های پمپاژ و تجهیزات نیروگاهی برای اتصال صنایع به تولیدکنندگان معتبر جهانی.",
          tags: ["فول‌استک", "چندزبانه (i18n)", "رابط کاربری سازمانی", "SSR سریع"],
        },
        "walmart-mussel": {
          title: "Walmart Mussel آلمان",
          badge: "صنعت و تولید پایدار · آلمان",
          description:
            "وب‌سایت رسمی تولیدکننده آلمانی پشم ارگانیک (تاسیس ۱۹۵۱) با کارخانه ۹۴٪ متکی بر انرژی بادی و ردیابی کامل زنجیره تامین.",
          tags: ["Next.js", "دوزبانه (EN/DE)", "وب‌سایت برند", "پرفورمنس بالا"],
        },
        "smart-electric": {
          title: "فروشگاه اسمارت الکتریک",
          badge: "فروشگاه اینترنتی · خانه هوشمند",
          description:
            "فروشگاه آنلاین تخصصی تجهیزات خانه هوشمند، برق و روشنایی مدرن، سیستم‌های امنیتی و تجهیزات زیرساخت شبکه.",
          tags: ["فروشگاه آنلاین", "کاتالوگ محصولات", "فول‌استک", "جستجو و فیلتر"],
        },
        "dr-motaghedi": {
          title: "دکتر بابک معتقدی",
          badge: "پلتفرم پزشکی و سلامت · تهران",
          description:
            "وب‌سایت تخصصی و سامانه نوبت‌دهی آنلاین فوق تخصص جراحی پلاستیک و زیبایی، همراه با دستیار هوشمند مشاوره بیماران.",
          tags: ["پلتفرم پزشکی", "طراحی UI/UX اختصاصی", "سئو حرفه‌ای", "دستیار هوشمند"],
        },
        totoroo: {
          title: "رستوران ژاپنی توتورو",
          badge: "منوی دیجیتال و سفارش آنلاین",
          description:
            "وب‌اپلیکیشن مدرن منوی تعاملی و سفارش آنلاین غذای ژاپنی با دسته‌بندی سریع، جستجوی لحظه‌ای و تجربه کاربری موبایل‌فرست.",
          tags: ["سفارش آنلاین", "منوی تعاملی", "انیمیشن رابط کاربری", "وب‌اپ مدرن"],
        },
      },
    },
    skills: {
      badge: "رزومه و توانمندی‌های فنی",
      heading: "مهارت‌ها و تجربیات",
      subheading:
        "بیش از ۷ سال فعالیت تخصصی به عنوان مهندس نرم‌افزار و متخصص فول‌استک — طراحی بک‌اندهای پایدار و رابط‌های کاربری مدرن.",
      backHome: "بازگشت به صفحه اصلی",
      categories: [
        {
          title: "مهندسی فرانت‌اند (Frontend)",
          description:
            "ساخت رابط‌های کاربری سریع، تعاملی و مدرن با جدیدترین معماری‌های اکوسیستم React و Next.js.",
          skills: [
            "Next.js (App Router)",
            "React 19",
            "TypeScript",
            "Tailwind CSS",
            "shadcn/ui",
            "Framer Motion",
            "مدیریت State",
          ],
        },
        {
          title: "بک‌اند و معماری سیستم",
          description:
            "طراحی و پیاده‌سازی میکروسرویس‌ها، معماری ماژولار و APIهای مقیاس‌پذیر با توان عملیاتی بالا.",
          skills: [
            "NestJS",
            "Node.js",
            "REST & GraphQL",
            "WebSockets",
            "Clean Architecture",
            "احراز هویت و RBAC",
            "طراحی سیستم (System Design)",
          ],
        },
        {
          title: "دیتابیس و زیرساخت ابری",
          description:
            "مدل‌سازی اصولی داده‌ها، لایه‌های کشینگ سریع و استقرار خودکار روی سرورهای ابری و لینوکس.",
          skills: [
            "PostgreSQL",
            "Redis",
            "Prisma / TypeORM",
            "Docker",
            "پایپ‌لاین‌های CI/CD",
            "Linux & Nginx",
            "Vercel & Cloud",
          ],
        },
        {
          title: "رهبری فنی و تحویل محصول",
          description:
            "۷+ سال تجربه تحویل صفر تا صد محصولات نرم‌افزاری از فاز تحلیل و معماری تا انتشار نهایی.",
          skills: [
            "توسعه محصول فول‌استک",
            "بهینه‌سازی سرعت و پرفورمنس",
            "کد ریویو و منتورینگ",
            "مدیریت چابک (Agile)",
            "مشاوره و معماری فنی",
          ],
        },
      ],
    },
    contact: {
      badge: "راه‌های ارتباط مستقیم و آدرس دفتر",
      heading: "تماس با من",
      subheading:
        "ایده محصول، پلتفرم سازمانی یا پروژه فول‌استک در ذهن دارید؟ مستقیماً با من در ارتباط باشید یا به صورت حضوری به دفتر مراجعه کنید.",
      backHome: "بازگشت به صفحه اصلی",
      channels: {
        phoneLabel: "تماس تلفنی مستقیم",
        phoneSub: "پاسخگویی تلفنی و واتساپ",
        telegramLabel: "تلگرام",
        telegramSub: "سریع‌ترین راه پیام مستقیم",
        linkedinLabel: "لینکدین",
        linkedinSub: "شبکه حرفه‌ای و رزومه",
        emailLabel: "پست الکترونیک",
        emailSub: "ارسال جزئیات پروژه و همکاری",
      },
      officeTitle: "موقعیت دفتر کار",
      officeRegion: "استان تهران · دماوند",
      coordsCopied: "مختصات کپی شد",
      getDirections: "مسیریابی مستقیم",
      openMaps: "باز کردن نقشه",
      appointmentNote: "امکان برگزاری جلسات حضوری با هماهنگی قبلی",
    },
    footer: {
      mottoLine1: "بزرگ رویا ببین. جسورانه مهندسی کن.",
      mottoLine2: "چیزی بساز که دنیا رو تکون بده.",
      copyPrompt: "[ برای کپی ایمیل کلیک کنید · شروع همکاری ]",
      copiedFeedback: "[ ایمیل misaqbabakhani777@gmail.com کپی شد ✓ ]",
      stayInTouchTitle: "می‌خواهید در ارتباط باشیم؟",
      stayInTouchDesc:
        "ایمیل خود را وارد کنید تا درباره محصول، معماری سیستم یا پروژه فول‌استک بعدی‌تان گفتگو کنیم.",
      emailPlaceholder: "ایمیل خود را وارد کنید",
      subscribeBtn: "ارسال",
      sentBtn: "ارسال شد",
      columns: {
        navigation: "دسترسی سریع",
        expertise: "تخصص‌ها",
        socials: "شبکه‌های اجتماعی",
        directContact: "ارتباط مستقیم",
      },
      links: {
        home: "صفحه اصلی",
        projects: "نمونه‌کارها",
        skillsResume: "مهارت‌ها و رزومه",
        contact: "تماس با من",
        fullstackSystems: "سیستم‌های فول‌استک",
        nextjsReact: "Next.js و React",
        nestjsNode: "NestJS و Node.js",
        postgresCloud: "PostgreSQL و کلود",
        directEmail: "ایمیل مستقیم",
        officeMap: "آدرس و نقشه دفتر",
        availableForWork: "آماده همکاری جدید",
      },
      roleCopyright: "مهندس نرم‌افزار و متخصص فول‌استک",
      craftedWith: "ساخته‌شده با",
      hostedBy: "میزبانی روی",
    },
    dock: {
      directMessage: "ارسال ایمیل مستقیم",
      callNow: "تماس تلفنی مستقیم",
    },
  },
};

interface LanguageContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Dictionary;
  isRtl: boolean;
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: "en",
  setLocale: () => {},
  t: dictionaries.en,
  isRtl: false,
});

const STORAGE_KEY = "misaq-portfolio-locale";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY) as Locale | null;
      if (saved === "en" || saved === "de" || saved === "fa") {
        setLocaleState(saved);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    const dir = dictionaries[locale].dir;
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
  }, [locale]);

  function setLocale(next: Locale) {
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  }

  return (
    <LanguageContext.Provider
      value={{
        locale,
        setLocale,
        t: dictionaries[locale],
        isRtl: dictionaries[locale].dir === "rtl",
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
