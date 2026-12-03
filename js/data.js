/* ==========================================================================
   DIPLOMATIC LIBERTY — MA'LUMOTLAR VA KONFIGURATSIYA FAYLI (js/data.js)
   VS Code da Google Form havolasini ulash, hamkor logotiplarini yoki jamoa
   a'zolarini tahrirlash uchun shu fayldan foydalaning.
   ========================================================================== */

const SITE_DATA = {
  /* ------------------------------------------------------------------------
     1. GOOGLE FORM INTEGRATSIYASI (Volontyorlik arizalari uchun)
     Saytdagi forma to'ldirilganda ma'lumotlar to'g'ridan-to'g'ri Google Form
     jadvaliga kelib tushishi uchun:
     - viewUrl: Google Form havolasi (.../viewform)
     - formResponseUrl: Google Form javob qabul qilish manzili (.../formResponse)
     - entries: Google Form dagi har bir savolning "entry.XXXXXXX" ID raqami
     (Saytdagi "Google Form sozlash" tugmasi orqali 1 bosishda avtomatik olish mumkin)
     ------------------------------------------------------------------------ */
  googleForm: {
    viewUrl: "",
    formResponseUrl: "",
    entries: {
      fullName: "entry.1000001",
      faculty: "entry.1000002",
      course: "entry.1000003",
      contact: "entry.1000004",
      ministry: "entry.1000005",
      skills: "entry.1000006",
      motivation: "entry.1000007"
    }
  },

  /* ------------------------------------------------------------------------
     2. HAMKORLAR VA INSTITUTSIONAL TASHKILOTLAR
     ------------------------------------------------------------------------ */
  partners: [
    {
      id: "jidu-yi",
      logo: "assets/logos/jidu-yoshlar-ittifoqi.png",
      tag: { uz: "Rasmiy Hamkor", en: "Official Partner" },
      name: {
        uz: "JIDU Yoshlar Ittifoqi",
        en: "UWED Youth Union"
      },
      description: {
        uz: "Jahon iqtisodiyoti va diplomatiya universiteti talabalarining ijtimoiy tashabbuslari, ma'naviy-ma'rifiy loyihalari va yoshlar faolligini qo'llab-quvvatlovchi asosiy hamkor tashkilot.",
        en: "Primary partner supporting student social initiatives, cultural-educational projects, and youth engagement at the University of World Economy and Diplomacy."
      }
    },
    {
      id: "jidu-uwed",
      logo: "assets/logos/jidu-university.png",
      tag: { uz: "Asosiy Universitet", en: "Host University" },
      name: {
        uz: "Jahon iqtisodiyoti va diplomatiya universiteti (JIDU)",
        en: "University of World Economy and Diplomacy (UWED)"
      },
      description: {
        uz: "Klub faoliyat yuritadigan oliy ta'lim muassasasi — xalqaro munosabatlar, jahon iqtisodiyoti va xalqaro huquq yo'nalishlaridagi talabalar tashabbuslari markazi.",
        en: "Our home institution fostering student leadership across international relations, world economy, and international law."
      }
    },
    {
      id: "uwed-sc",
      logo: "assets/logos/uwed-students-council.png",
      tag: { uz: "Hamkor Talabalar Kengashi", en: "Partner Student Council" },
      name: {
        uz: "UWED Students' Council",
        en: "UWED Students' Council"
      },
      description: {
        uz: "Universitet talabalarining o'zini o'zi boshqarish organi bilan teng huquqlilik, o'zaro hurmat va qo'shma talabalar loyihalarini amalga oshirish bo'yicha strategik hamkorlik.",
        en: "Strategic partnership with the university's student self-governance body built on equality, mutual respect, and joint student initiatives."
      }
    }
  ],

  /* ------------------------------------------------------------------------
     3. JAMOA A'ZOLARI
     Haqiqiy ism-familiya va rasmlarni (assets/team/...) shu yerdan tahrirlang.
     ------------------------------------------------------------------------ */
  teamMembers: [
    {
      role: { uz: "Klub Prezidenti • Kengash Raisi", en: "Club President • Council Chair" },
      name: { uz: "Prezident (Ta'sischi)", en: "President (Founder)" },
      meta: { uz: "Klub strategiyasi va umumiy boshqaruv", en: "Club strategy & overall leadership" },
      avatar: "assets/team/avatar-placeholder.svg"
    },
    {
      role: { uz: "Sport va tadbirlar vaziri", en: "Minister of Sports & Events" },
      name: { uz: "Vazirlik Rahbari", en: "Ministry Lead" },
      meta: { uz: "Turnirlar, marosimlar va tadbirlar logistikasi", en: "Tournaments, ceremonies & event logistics" },
      avatar: "assets/team/avatar-placeholder.svg"
    },
    {
      role: { uz: "Madaniyat va yoshlar ishlari vaziri", en: "Minister of Culture & Youth Affairs" },
      name: { uz: "Vazirlik Rahbari", en: "Ministry Lead" },
      meta: { uz: "Kitobxonlik, talabalar takliflari va ko'ngillilik", en: "Reading club, student proposals & volunteering" },
      avatar: "assets/team/avatar-placeholder.svg"
    },
    {
      role: { uz: "Media va raqamli ishlar vaziri", en: "Minister of Media & Digital Affairs" },
      name: { uz: "Vazirlik Rahbari", en: "Ministry Lead" },
      meta: { uz: "Rasmiy kanallar, brend, veb-sayt va arxiv", en: "Official channels, brand, website & archive" },
      avatar: "assets/team/avatar-placeholder.svg"
    },
    {
      role: { uz: "Tashqi ishlar vaziri", en: "Minister of Foreign Affairs" },
      name: { uz: "Vazirlik Rahbari", en: "Ministry Lead" },
      meta: { uz: "OTMlararo aloqalar, memorandumlar va protokol", en: "Inter-university relations, MOUs & protocol" },
      avatar: "assets/team/avatar-placeholder.svg"
    },
    {
      role: { uz: "Moliya va rivojlanish vaziri", en: "Minister of Finance & Development" },
      name: { uz: "Vazirlik Rahbari", en: "Ministry Lead" },
      meta: { uz: "Shaffof hisob-kitob, grantlar va rivojlanish", en: "Transparent accounting, grants & growth" },
      avatar: "assets/team/avatar-placeholder.svg"
    }
  ],

  /* ------------------------------------------------------------------------
     4. BOSHQARUV IERARXIYASI
     ------------------------------------------------------------------------ */
  governanceLevels: [
    {
      level: { uz: "1-daraja • Rahbariyat", en: "Tier 1 • Executive" },
      title: { uz: "Prezident (Kengash Raisi)", en: "President (Council Chair)" },
      detailTitle: {
        uz: "Klub Prezidentining asosiy vazifalari",
        en: "Core Responsibilities of the Club President"
      },
      detailDesc: {
        uz: "Klubni umumiy boshqaradi, Universitet ma'muriyati va hamkor tashkilotlar bilan muloqot olib boradi, vazirliklar faoliyatini muvofiqlashtiradi hamda hamkorlik kelishuvlarini Kengash bilan birgalikda tasdiqlaydi.",
        en: "Provides overall leadership, represents the Club before University administration and partners, coordinates ministries, and approves partnerships alongside the Council."
      }
    },
    {
      level: { uz: "2-daraja • Kollegial Organ", en: "Tier 2 • Collegial Body" },
      title: { uz: "Vazirlar Kengashi (5 Vazir)", en: "Council of Ministers (5 Ministers)" },
      detailTitle: {
        uz: "Vazirlar Kengashining kollegial boshqaruvi",
        en: "Collegial Governance by the Council of Ministers"
      },
      detailDesc: {
        uz: "Prezident va 5 ta vazirdan iborat ijroiya kengash haftalik yig'ilishlarda loyihalarni rejalashtiradi, qarorlarni ko'pchilik ovoz bilan qabul qiladi hamda natijalarni klub a'zolariga ochiq e'lon qiladi.",
        en: "Composed of the President and 5 Ministers, meeting regularly to plan initiatives, make majority decisions, and share updates transparently with members."
      }
    },
    {
      level: { uz: "3-daraja • Amaliy Jamoalar", en: "Tier 3 • Operational Teams" },
      title: { uz: "Ishchi Guruhlar va Ko'ngilli Jamoalar", en: "Working Groups & Volunteer Teams" },
      detailTitle: {
        uz: "Vazirliklar huzuridagi ko'ngilli jamoalar",
        en: "Volunteer Working Groups Across Ministries"
      },
      detailDesc: {
        uz: "Har bir vazir o'z yo'nalishi bo'yicha talaba ko'ngillilardan iborat ishchi guruhlarni shakllantiradi. Volontyorlar loyihalarni bevosita tashkil etish, media yoritish va xalqaro tadbirlarda tajriba orttiradilar.",
        en: "Each Minister builds student volunteer working groups within their portfolio, giving volunteers hands-on roles in event execution, media, and diplomacy."
      }
    }
  ],

  /* ------------------------------------------------------------------------
     5. 5 TA ASOSIY VAZIRLIK
     ------------------------------------------------------------------------ */
  ministries: [
    {
      id: "sport",
      code: { uz: "01-Vazirlik", en: "Ministry 01" },
      title: { uz: "Sport va tadbirlar vazirligi", en: "Ministry of Sports & Events" },
      tasks: {
        uz: [
          "Sport musobaqalari va sog'lomlashtirish tadbirlarini tashkil etish",
          "Klub ochilish marosimi, uchrashuvlar va turnirlarni rejalashtirish",
          "Tadbirlarda tartib, reglament va tashkiliy sifatni ta'minlash"
        ],
        en: [
          "Organizing sports tournaments and wellness activities",
          "Planning opening ceremonies, club meetings, and competitions",
          "Ensuring order, protocol, and seamless event logistics"
        ]
      }
    },
    {
      id: "culture",
      code: { uz: "02-Vazirlik", en: "Ministry 02" },
      title: { uz: "Madaniyat va yoshlar ishlari vazirligi", en: "Ministry of Culture & Youth Affairs" },
      tasks: {
        uz: [
          "Madaniy, intellektual va kitobxonlik kechalarini o'tkazish",
          "Talabalar murojaat va takliflarini yig'ib ma'muriyatga kiritish",
          "Ko'ngillilik tashabbuslari va iqtidorli talabalarni qo'llab-quvvatlash"
        ],
        en: [
          "Hosting cultural, intellectual, and reading club sessions",
          "Collecting student proposals on campus opportunities",
          "Supporting volunteering initiatives and talented students"
        ]
      }
    },
    {
      id: "media",
      code: { uz: "03-Vazirlik", en: "Ministry 03" },
      title: { uz: "Media va raqamli ishlar vazirligi", en: "Ministry of Media & Digital Affairs" },
      tasks: {
        uz: [
          "Rasmiy kanallar (Telegram, Instagram, veb-sayt va bot) boshqaruvi",
          "Klub brendi, logotipi hamda foto-video materiallar sifati",
          "A'zolar bazasi va hujjatlarning raqamli arxivini yuritish"
        ],
        en: [
          "Managing official channels (Telegram, Instagram, website & bot)",
          "Brand identity, logo stewardship, and photo/video production",
          "Maintaining member registries and digital archives"
        ]
      }
    },
    {
      id: "foreign",
      code: { uz: "04-Vazirlik", en: "Ministry 04" },
      title: { uz: "Tashqi ishlar vazirligi", en: "Ministry of Foreign Affairs" },
      tasks: {
        uz: [
          "Universitetlararo aloqalar va qo'shma loyihalarni rivojlantirish",
          "Hamkorlik memorandumlari va kelishuv loyihalarini tayyorlash",
          "Delegatsiyalar qabuli, diplomatik protokol va tashqi hamkorlik"
        ],
        en: [
          "Developing inter-university relations and joint projects",
          "Drafting cooperation memorandums and partnership agreements",
          "Delegation reception, diplomatic protocol, and external outreach"
        ]
      }
    },
    {
      id: "finance",
      code: { uz: "05-Vazirlik", en: "Ministry 05" },
      title: { uz: "Moliya va rivojlanish vazirligi", en: "Ministry of Finance & Development" },
      tasks: {
        uz: [
          "Shaffof kirim-chiqim reestri hamda davriy moliyaviy hisobotlar",
          "Homiylar, grantlar va tashqi resurslarni jalb qilish",
          "Klubning uzoq muddatli rivojlanish strategiyasini ishlab chiqish"
        ],
        en: [
          "Transparent income/expense registry and periodic financial reports",
          "Attracting sponsors, grants, and external resources",
          "Developing the Club's long-term growth strategy"
        ]
      }
    }
  ],

  /* ------------------------------------------------------------------------
     6. FAOLIYAT YO'NALISHLARI
     ------------------------------------------------------------------------ */
  activities: [
    {
      category: "diplomacy",
      badge: { uz: "Diplomatiya", en: "Diplomacy" },
      title: { uz: "Munozara va Muzokaralar", en: "Debates & Negotiations" },
      desc: {
        uz: "Xalqaro munosabatlar, diplomatik muzokara texnikasi va ommaviy nutq madaniyati bo'yicha amaliy simulyatsiyalar.",
        en: "Practical simulations in international relations, negotiation techniques, and public speaking."
      },
      meta: { uz: "Tashqi ishlar yo'nalishi", en: "Diplomacy Track" }
    },
    {
      category: "diplomacy",
      badge: { uz: "Protokol", en: "Protocol" },
      title: { uz: "Diplomatik Protokol", en: "Diplomatic Protocol" },
      desc: {
        uz: "Rasmiy uchrashuvlar, delegatsiyalarni kutib olish va xalqaro etiket qoidalari bo'yicha maxsus mahorat darslari.",
        en: "Workshops on official receptions, hosting delegations, and international etiquette standards."
      },
      meta: { uz: "Rasmiy marosimlar", en: "Official Protocol" }
    },
    {
      category: "education",
      badge: { uz: "Tillar", en: "Languages" },
      title: { uz: "Xorijiy Tillar Amaliyoti", en: "Foreign Language Practice" },
      desc: {
        uz: "Ingliz, rus va boshqa xorijiy tillarda muloqot klublari, akademik yozuv va xalqaro aloqalar ko'nikmalari.",
        en: "Conversation clubs in English, Russian, and other languages focused on academic and diplomatic communication."
      },
      meta: { uz: "Til klublari", en: "Language Clubs" }
    },
    {
      category: "education",
      badge: { uz: "Raqamli ko'nikmalar", en: "Digital Skills" },
      title: { uz: "Axborot Texnologiyalari (IT)", en: "Information Technology (IT)" },
      desc: {
        uz: "Talabalar uchun zamonaviy raqamli vositalar, media savodxonlik va IT loyihalar bo'yicha amaliy mashg'ulotlar.",
        en: "Hands-on sessions in modern digital tools, media literacy, and student IT initiatives."
      },
      meta: { uz: "Media va IT", en: "Media & Tech" }
    },
    {
      category: "campus",
      badge: { uz: "Kampus tashabbusi", en: "Campus Initiative" },
      title: { uz: "Universitet Imkoniyatlari Reestri", en: "Campus Opportunities Registry" },
      desc: {
        uz: "JIDUdagi mavjud va kam foydalanilayotgan imkoniyatlarni aniqlab, ma'muriyatga asoslangan takliflar kiritish.",
        en: "Identifying underutilized university facilities and presenting structured proposals to administration."
      },
      meta: { uz: "Talabalar tashabbusi", en: "Student Initiatives" }
    },
    {
      category: "campus",
      badge: { uz: "Ko'ngillilik", en: "Volunteering" },
      title: { uz: "Volontyorlik va Ijtimoiy Loyihalar", en: "Volunteering & Social Projects" },
      desc: {
        uz: "Universitet va universitetlararo forumlar, konferensiyalar hamda ijtimoiy aksiyalarda ko'ngilli sifatida ishtirok etish.",
        en: "Volunteering in university and inter-university forums, conferences, and community initiatives."
      },
      meta: { uz: "Ko'ngillilar korpusi", en: "Volunteer Corps" }
    },
    {
      category: "culture",
      badge: { uz: "Intellektual", en: "Intellectual" },
      title: { uz: "Kitobxonlik Madaniyati", en: "Reading Culture Club" },
      desc: {
        uz: "Siyosat, iqtisodiyot, tarix va jahon adabiyotiga oid asarlar muhokamasi hamda iqtidorli talabalarni qo'llab-quvvatlash.",
        en: "Discussions on politics, economics, history, and world literature supporting talented students."
      },
      meta: { uz: "Madaniyat va yoshlar", en: "Culture & Youth" }
    },
    {
      category: "culture",
      badge: { uz: "Sog'lom hayot", en: "Sports" },
      title: { uz: "Sport Turnirlari", en: "Sports Tournaments" },
      desc: {
        uz: "Fakultetlararo va universitetlararo sport musobaqalari orqali jamoaviy birdamlik va sog'lom turmush tarzini targ'ib qilish.",
        en: "Inter-faculty and inter-university sports competitions promoting unity and healthy lifestyles."
      },
      meta: { uz: "Sport va tadbirlar", en: "Sports & Events" }
    },
    {
      category: "diplomacy",
      badge: { uz: "Hamkorlik", en: "Outreach" },
      title: { uz: "OTMlararo Do'stlik Tarmog'i", en: "Inter-University Network" },
      desc: {
        uz: "Boshqa oliy ta'lim muassasalari talabalar klublari bilan tajriba almashinuvi, qo'shma forumlar va delegatsiya tashriflari.",
        en: "Exchange programs, joint forums, and delegation visits with student clubs across other universities."
      },
      meta: { uz: "Strategik hamkorlik", en: "Strategic Outreach" }
    }
  ]
};
