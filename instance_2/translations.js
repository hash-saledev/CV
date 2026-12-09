/**
 * Centralized localization dictionary for Helena Lindqvist's resume (RU / EN / AR).
 * Uses Modern Standard Arabic (MSA) for Arabic, Business English for EN, and natural Russian for RU.
 */
window.RESUME_TRANSLATIONS = {
    en: {
        meta: {
            title: "Helena Lindqvist — Senior Product Designer & Design Systems Lead",
            description: "Interactive portfolio resume of Helena Lindqvist, Senior Product Designer and Design Systems Lead based in Zurich, Switzerland."
        },
        nav: {
            profile: "Profile",
            experience: "Experience",
            projects: "Projects",
            skills: "Skills",
            education: "Education",
            menuOpen: "Open navigation menu",
            menuClose: "Close navigation menu"
        },
        actions: {
            downloadPdf: "Download PDF",
            printAria: "Export resume as PDF",
            backToTop: "Back to top",
            copy: "Copy",
            copied: "Copied to clipboard",
            emailLabel: "Email",
            phoneLabel: "Phone",
            locationLabel: "Location",
            portfolioLabel: "Portfolio"
        },
        hero: {
            monogram: "HL",
            availability: "Open to Staff & Lead Roles",
            name: "Helena Lindqvist",
            jobTitle: "Senior Product Designer & Design Systems Lead",
            location: "Zurich, Switzerland"
        },
        kpis: [
            { value: "8+", label: "Years in Product Design" },
            { value: "42k+", label: "Enterprise Users Served" },
            { value: "45%", label: "Fewer UI Handoff Defects" }
        ],
        sections: {
            profile: "Personal Profile",
            contact: "Contact Information",
            languages: "Languages",
            competencies: "Core Competencies",
            experience: "Work Experience",
            projects: "Selected Case Studies",
            skills: "Skills & Proficiency",
            education: "Education & Certifications"
        },
        profileText:
            "Senior Product Designer with 8+ years of experience crafting B2B fintech platforms, enterprise cloud tools, and scalable multi-brand design systems. Focused on WCAG 2.2 accessibility, design-to-code token architecture, and measurable usability outcomes.",
        contact: {
            phone: "+41 44 580 24 91",
            email: "helena.lindqvist@atelier-ux.ch",
            location: "Zurich, Switzerland",
            portfolio: "lindqvist-design.ch"
        },
        languages: [
            { name: "Swedish", level: "Native", code: "SE" },
            { name: "English", level: "C2 · Proficient", code: "EN" },
            { name: "German", level: "B2 · Upper-Int.", code: "DE" },
            { name: "French", level: "B1 · Intermediate", code: "FR" }
        ],
        competencies: [
            "Design Systems",
            "WCAG 2.2 Accessibility",
            "B2B FinTech UX",
            "Design Tokens",
            "User Research",
            "Design Ops"
        ],
        experiences: [
            {
                role: "Lead Product Designer",
                company: "Helvetia FinTech AG",
                location: "Zurich",
                period: "2023 — 2026",
                badge: "Current",
                bullets: [
                    "Led the end-to-end redesign of the corporate treasury and cross-border payments workspace for 42,000+ enterprise clients, increasing task completion rate by 31% and reducing onboarding time from 14 to 5 minutes.",
                    "Architected a unified multi-theme Design System (Figma + CSS custom properties token pipeline) adopted across 6 product squads, cutting UI engineering handoff defects by 45%."
                ]
            },
            {
                role: "Senior UI/UX Designer",
                company: "Nordic Cloud Systems",
                location: "Stockholm",
                period: "2020 — 2023",
                badge: "3 yrs",
                bullets: [
                    "Designed real-time cloud observability dashboards, alert triage flows, and granular RBAC permission interfaces for enterprise engineering teams.",
                    "Facilitated 60+ moderated usability sessions and instituted continuous discovery sprints alongside product managers and frontend leads."
                ]
            },
            {
                role: "Product Designer",
                company: "Verve Digital Studio",
                location: "Stockholm",
                period: "2018 — 2020",
                badge: "2 yrs",
                bullets: [
                    "Delivered responsive web applications, interactive prototypes, and digital brand guidelines for Nordic healthcare and retail partners.",
                    "Standardized component documentation and responsive grid templates, accelerating client prototype delivery by 30%."
                ]
            }
        ],
        projects: [
            {
                tag: "Design System",
                year: "2025",
                title: "Aether Token Architecture",
                description:
                    "Multi-brand semantic token system and 48-component library supporting light, dark, high-contrast, and bidirectional RTL layouts.",
                metric: "Adopted by 6 squads"
            },
            {
                tag: "FinTech UX",
                year: "2024",
                title: "VaultPay FX Approval Hub",
                description:
                    "Multi-currency approval workflow and audit-ready transaction timeline built for corporate CFOs and treasury analysts.",
                metric: "+31% task completion"
            },
            {
                tag: "Accessibility",
                year: "2023",
                title: "Clarity WCAG 2.2 Audit Kit",
                description:
                    "Interactive contrast, focus-order, and screen-reader annotation toolkit integrated into product design QA reviews.",
                metric: "100% AA compliance"
            }
        ],
        skillFilters: [
            { id: "all", label: "All Skills" },
            { id: "design", label: "Product & UX" },
            { id: "systems", label: "Systems & Tech" }
        ],
        skills: [
            { name: "Design Systems & Tokens", category: "systems", level: 96, meta: "Figma · CSS Variables" },
            { name: "Product Strategy & UX Architecture", category: "design", level: 95, meta: "B2B SaaS · FinTech" },
            { name: "Interaction Design & Prototyping", category: "design", level: 94, meta: "Micro-interactions" },
            { name: "Accessibility (WCAG 2.2 AA/AAA)", category: "systems", level: 92, meta: "ARIA · Keyboard Nav" },
            { name: "User Research & Usability Testing", category: "design", level: 89, meta: "60+ Moderated Studies" },
            { name: "HTML5 / CSS3 & Frontend Collaboration", category: "systems", level: 87, meta: "Grid · Logical CSS" }
        ],
        education: [
            {
                institution: "KTH Royal Institute of Technology",
                period: "2014 — 2018",
                degree: "B.Sc. in Human-Computer Interaction & Media Technology",
                detail: "Thesis on cognitive load reduction in high-density financial interfaces."
            },
            {
                institution: "IAAP Certification",
                period: "2024",
                degree: "Certified Professional in Accessibility Core Competencies (CPACC)",
                detail: "Universal design principles, assistive technologies, and inclusive standards."
            },
            {
                institution: "Nielsen Norman Group (NN/g)",
                period: "2022",
                degree: "UX Certification — Interaction Design Specialty",
                detail: "Complex workflow architecture, usability benchmarking, and design leadership."
            }
        ],
        footerNote: "Helena Lindqvist · Curriculum Vitae · Ready for print & PDF export"
    },

    ru: {
        meta: {
            title: "Хелена Линдквист — Ведущий продуктовый дизайнер и руководитель дизайн-систем",
            description: "Интерактивное резюме Хелены Линдквист, ведущего продуктового дизайнера и специалиста по дизайн-системам в Цюрихе."
        },
        nav: {
            profile: "Профиль",
            experience: "Опыт",
            projects: "Проекты",
            skills: "Навыки",
            education: "Образование",
            menuOpen: "Открыть меню навигации",
            menuClose: "Закрыть меню навигации"
        },
        actions: {
            downloadPdf: "Скачать PDF",
            printAria: "Экспортировать резюме в PDF",
            backToTop: "Наверх",
            copy: "Копировать",
            copied: "Скопировано в буфер обмена",
            emailLabel: "Эл. почта",
            phoneLabel: "Телефон",
            locationLabel: "Локация",
            portfolioLabel: "Портфолио"
        },
        hero: {
            monogram: "ХЛ",
            availability: "Открыта к ролям Lead / Staff",
            name: "Хелена Линдквист",
            jobTitle: "Ведущий продуктовый дизайнер и руководитель дизайн-систем",
            location: "Цюрих, Швейцария"
        },
        kpis: [
            { value: "8+", label: "Лет в продуктовом дизайне" },
            { value: "42k+", label: "Корпоративных пользователей" },
            { value: "45%", label: "Меньше дефектов при передаче в разработку" }
        ],
        sections: {
            profile: "Профиль",
            contact: "Контактные данные",
            languages: "Языки",
            competencies: "Ключевые компетенции",
            experience: "Опыт работы",
            projects: "Избранные проекты",
            skills: "Навыки и экспертиза",
            education: "Образование и сертификаты"
        },
        profileText:
            "Ведущий продуктовый дизайнер с опытом более 8 лет в создании B2B-финтех платформ, облачных корпоративных сервисов и масштабируемых дизайн-систем. Специализируюсь на доступности WCAG 2.2, архитектуре дизайн-токенов и измеримом росте продуктовых метрик.",
        contact: {
            phone: "+41 44 580 24 91",
            email: "helena.lindqvist@atelier-ux.ch",
            location: "Цюрих, Швейцария",
            portfolio: "lindqvist-design.ch"
        },
        languages: [
            { name: "Шведский", level: "Родной", code: "SE" },
            { name: "Английский", level: "C2 · Свободно", code: "EN" },
            { name: "Немецкий", level: "B2 · Выше среднего", code: "DE" },
            { name: "Французский", level: "B1 · Средний", code: "FR" }
        ],
        competencies: [
            "Дизайн-системы",
            "Доступность WCAG 2.2",
            "B2B FinTech UX",
            "Дизайн-токены",
            "UX-исследования",
            "Design Ops"
        ],
        experiences: [
            {
                role: "Ведущий продуктовый дизайнер (Lead)",
                company: "Helvetia FinTech AG",
                location: "Цюрих",
                period: "2023 — 2026",
                badge: "Текущая",
                bullets: [
                    "Руководила полным редизайном корпоративного казначейского портала и международных платежей для 42 000+ бизнес-клиентов: успешность выполнения сценариев выросла на 31%, а время онбординга сократилось с 14 до 5 минут.",
                    "Спроектировала единую мультитемную дизайн-систему (Figma + конвейер CSS-токенов) для 6 продуктовых команд, снизив число UI-дефектов при передаче в разработку на 45%."
                ]
            },
            {
                role: "Старший UI/UX-дизайнер",
                company: "Nordic Cloud Systems",
                location: "Стокгольм",
                period: "2020 — 2023",
                badge: "3 года",
                bullets: [
                    "Разрабатывала дашборды облачного мониторинга, сценарии обработки инцидентов и интерфейсы ролевого доступа (RBAC) для корпоративных DevOps-команд.",
                    "Провела более 60 модерируемых юзабилити-тестирований и внедрила регулярные discovery-спринты совместно с продакт-менеджерами и тимлидами."
                ]
            },
            {
                role: "Продуктовый дизайнер",
                company: "Verve Digital Studio",
                location: "Стокгольм",
                period: "2018 — 2020",
                badge: "2 года",
                bullets: [
                    "Создавала адаптивные веб-приложения, интерактивные прототипы и цифровые гайдлайны для скандинавских компаний в сферах медицины и электронной коммерции.",
                    "Стандартизировала библиотеку компонентов и сеточные шаблоны, ускорив подготовку прототипов для клиентов на 30%."
                ]
            }
        ],
        projects: [
            {
                tag: "Дизайн-система",
                year: "2025",
                title: "Aether Token Architecture",
                description:
                    "Мультибрендовая система семантических токенов и библиотека из 48 компонентов с поддержкой светлой, тёмной, высококонтрастной тем и RTL-вёрстки.",
                metric: "Внедрена в 6 командах"
            },
            {
                tag: "FinTech UX",
                year: "2024",
                title: "VaultPay FX Approval Hub",
                description:
                    "Интерфейс многоуровневого согласования мультивалютных операций и аудита транзакций для финансовых директоров и казначеев.",
                metric: "+31% к завершению задач"
            },
            {
                tag: "Доступность",
                year: "2023",
                title: "Clarity WCAG 2.2 Audit Kit",
                description:
                    "Набор инструментов для проверки контрастности, порядка фокуса и аннотаций для скринридеров на этапе дизайн-ревью.",
                metric: "100% соответствие AA"
            }
        ],
        skillFilters: [
            { id: "all", label: "Все навыки" },
            { id: "design", label: "Продукт и UX" },
            { id: "systems", label: "Системы и технологии" }
        ],
        skills: [
            { name: "Дизайн-системы и токены", category: "systems", level: 96, meta: "Figma · CSS-переменные" },
            { name: "Продуктовая стратегия и UX-архитектура", category: "design", level: 95, meta: "B2B SaaS · FinTech" },
            { name: "Интерактивный дизайн и прототипирование", category: "design", level: 94, meta: "Микровзаимодействия" },
            { name: "Доступность (WCAG 2.2 AA/AAA)", category: "systems", level: 92, meta: "ARIA · Навигация с клавиатуры" },
            { name: "UX-исследования и юзабилити-тесты", category: "design", level: 89, meta: "60+ интервью и тестов" },
            { name: "HTML5 / CSS3 и взаимодействие с фронтендом", category: "systems", level: 87, meta: "Grid · Логический CSS" }
        ],
        education: [
            {
                institution: "Королевский технологический институт (KTH)",
                period: "2014 — 2018",
                degree: "Бакалавр в области человеко-компьютерного взаимодействия и медиатехнологий",
                detail: "Дипломная работа о снижении когнитивной нагрузки в сложных финансовых интерфейсах."
            },
            {
                institution: "Сертификация IAAP",
                period: "2024",
                degree: "Сертифицированный специалист по базовым компетенциям доступности (CPACC)",
                detail: "Принципы универсального дизайна, вспомогательные технологии и стандарты инклюзивности."
            },
            {
                institution: "Nielsen Norman Group (NN/g)",
                period: "2022",
                degree: "Сертификация UX — специализация «Интерактивный дизайн»",
                detail: "Проектирование сложных рабочих процессов, бенчмаркинг юзабилити и дизайн-лидерство."
            }
        ],
        footerNote: "Хелена Линдквист · Резюме · Подготовлено для печати и экспорта в PDF"
    },

    ar: {
        meta: {
            title: "هيلينا ليندكفيست — مصممة منتجات أولى وقائدة أنظمة التصميم",
            description: "السيرة الذاتية التفاعلية لهيلينا ليندكفيست، مصممة منتجات أولى وقائدة أنظمة التصميم في زيورخ، سويسرا."
        },
        nav: {
            profile: "الملف الشخصي",
            experience: "الخبرات",
            projects: "المشاريع",
            skills: "المهارات",
            education: "التعليم",
            menuOpen: "فتح قائمة التنقل",
            menuClose: "إغلاق قائمة التنقل"
        },
        actions: {
            downloadPdf: "تحميل PDF",
            printAria: "تصدير السيرة الذاتية بصيغة PDF",
            backToTop: "العودة إلى الأعلى",
            copy: "نسخ",
            copied: "تم النسخ إلى الحافظة",
            emailLabel: "البريد الإلكتروني",
            phoneLabel: "الهاتف",
            locationLabel: "الموقع",
            portfolioLabel: "معرض الأعمال"
        },
        hero: {
            monogram: "HL",
            availability: "متاحة للأدوار القيادية والاستشارية",
            name: "هيلينا ليندكفيست",
            jobTitle: "مصممة منتجات أولى وقائدة أنظمة التصميم",
            location: "زيورخ، سويسرا"
        },
        kpis: [
            { value: "+8", label: "سنوات في تصميم المنتجات" },
            { value: "+42k", label: "عميل مؤسسي مستفيد" },
            { value: "45%", label: "انخفاض أخطاء تسليم الواجهات" }
        ],
        sections: {
            profile: "الملف الشخصي",
            contact: "معلومات التواصل",
            languages: "اللغات",
            competencies: "الكفاءات الأساسية",
            experience: "الخبرات العملية",
            projects: "دراسات الحالة والمشاريع",
            skills: "المهارات ومستوى الإتقان",
            education: "التعليم والشهادات المهنية"
        },
        profileText:
            "مصممة منتجات أولى بخبرة تتجاوز 8 سنوات في بناء منصات التقنية المالية (FinTech) للشركات، والحلول السحابية المؤسسية، وأنظمة التصميم القابلة للتوسع. أركز على معايير إتاحة الوصول (WCAG 2.2)، وهندسة رموز التصميم (Design Tokens)، وتحقيق نتائج ملموسة في سهولة الاستخدام.",
        contact: {
            phone: "+41 44 580 24 91",
            email: "helena.lindqvist@atelier-ux.ch",
            location: "زيورخ، سويسرا",
            portfolio: "lindqvist-design.ch"
        },
        languages: [
            { name: "السويدية", level: "اللغة الأم", code: "SE" },
            { name: "الإنجليزية", level: "C2 · إتقان تام", code: "EN" },
            { name: "الألمانية", level: "B2 · فوق المتوسط", code: "DE" },
            { name: "الفرنسية", level: "B1 · متوسط", code: "FR" }
        ],
        competencies: [
            "أنظمة التصميم",
            "إتاحة الوصول WCAG 2.2",
            "تجربة المستخدم المالية",
            "رموز التصميم",
            "أبحاث المستخدمين",
            "عمليات التصميم"
        ],
        experiences: [
            {
                role: "قائدة تصميم المنتجات",
                company: "Helvetia FinTech AG",
                location: "زيورخ",
                period: "2023 — 2026",
                badge: "الحالي",
                bullets: [
                    "قادت إعادة التصميم الشاملة لمنصة الخزينة المؤسسية والمدفوعات العابرة للحدود لأكثر من 42,000 عميل من الشركات، مما رفع معدل إتمام المهام بنسبة 31% وقلّص وقت الإعداد من 14 دقيقة إلى 5 دقائق.",
                    "صمّمت نظام تصميم موحداً متعدد السمات (Figma + مسار رموز CSS) اعتمدته 6 فرق منتجات، مما خفّض عيوب التسليم البرمجي للواجهات بنسبة 45%."
                ]
            },
            {
                role: "مصممة أولى لتجربة وواجهات المستخدم",
                company: "Nordic Cloud Systems",
                location: "ستوكهولم",
                period: "2020 — 2023",
                badge: "3 سنوات",
                bullets: [
                    "صمّمت لوحات مراقبة السحابة الفورية، ومسارات فرز التنبيهات، وواجهات إدارة الصلاحيات الدقيقة (RBAC) لفرق الهندسة في المؤسسات.",
                    "أدارت أكثر من 60 جلسة اختبار قابلية استخدام موجّهة وأسست دورات استكشاف مستمرة بالتعاون مع مديري المنتجات وقادة التطوير."
                ]
            },
            {
                role: "مصممة منتجات رقمية",
                company: "Verve Digital Studio",
                location: "ستوكهولم",
                period: "2018 — 2020",
                badge: "سنتان",
                bullets: [
                    "طوّرت تطبيقات ويب متجاوبة ونماذج أولية تفاعلية وأدلة هوية رقمية لشركاء في قطاعي الرعاية الصحية والتجارة الإلكترونية.",
                    "وحّدت توثيق المكونات وقوالب الشبكات المتجاوبة، مما سرّع تسليم النماذج الأولية للعملاء بنسبة 30%."
                ]
            }
        ],
        projects: [
            {
                tag: "نظام تصميم",
                year: "2025",
                title: "Aether Token Architecture",
                description:
                    "نظام رموز دلالية متعدد العلامات ومكتبة تضم 48 مكوناً تدعم الوضع الفاتح والداكن والتباين العالي والتخطيط ثنائي الاتجاه (RTL).",
                metric: "معتمد لدى 6 فرق"
            },
            {
                tag: "التقنية المالية",
                year: "2024",
                title: "VaultPay FX Approval Hub",
                description:
                    "مسار اعتماد العمليات متعددة العملات وسجل تدقيق زمني للمعاملات مصمم للمديرين الماليين ومحللي الخزينة.",
                metric: "+31% إتمام المهام"
            },
            {
                tag: "إتاحة الوصول",
                year: "2023",
                title: "Clarity WCAG 2.2 Audit Kit",
                description:
                    "مجموعة أدوات لفحص التباين وترتيب التركيز وتوضيحات قارئات الشاشة مدمجة ضمن مراجعات جودة التصميم.",
                metric: "توافق 100% مع AA"
            }
        ],
        skillFilters: [
            { id: "all", label: "جميع المهارات" },
            { id: "design", label: "المنتج وتجربة المستخدم" },
            { id: "systems", label: "الأنظمة والتقنية" }
        ],
        skills: [
            { name: "أنظمة التصميم والرموز", category: "systems", level: 96, meta: "Figma · متغيرات CSS" },
            { name: "استراتيجية المنتج وهندسة UX", category: "design", level: 95, meta: "B2B SaaS · FinTech" },
            { name: "تصميم التفاعل والنماذج الأولية", category: "design", level: 94, meta: "التفاعلات الدقيقة" },
            { name: "إتاحة الوصول (WCAG 2.2 AA/AAA)", category: "systems", level: 92, meta: "ARIA · التنقل بلوحة المفاتيح" },
            { name: "أبحاث المستخدمين واختبارات الاستخدام", category: "design", level: 89, meta: "أكثر من 60 دراسة" },
            { name: "HTML5 / CSS3 والتعاون الهندسي", category: "systems", level: 87, meta: "Grid · الخصائص المنطقية" }
        ],
        education: [
            {
                institution: "المعهد الملكي للتكنولوجيا (KTH)",
                period: "2014 — 2018",
                degree: "بكالوريوس في التفاعل بين الإنسان والحاسوب وتقنيات الإعلام",
                detail: "أطروحة التخرج حول تقليل العبء المعرفي في الواجهات المالية عالية الكثافة."
            },
            {
                institution: "اعتماد IAAP الدولي",
                period: "2024",
                degree: "أخصائي معتمد في الكفاءات الأساسية لإتاحة الوصول (CPACC)",
                detail: "مبادئ التصميم الشامل، والتقنيات المساعدة، ومعايير الوصول الرقمي."
            },
            {
                institution: "مجموعة نيلسن نورمان (NN/g)",
                period: "2022",
                degree: "شهادة تجربة المستخدم — تخصص تصميم التفاعل",
                detail: "هندسة مسارات العمل المعقدة، وقياس سهولة الاستخدام، وقيادة فرق التصميم."
            }
        ],
        footerNote: "هيلينا ليندكفيست · السيرة الذاتية · مهيأة للطباعة والتصدير بصيغة PDF"
    }
};
