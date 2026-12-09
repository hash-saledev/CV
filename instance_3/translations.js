/**
 * Centralized localization dictionary for Karim Haddad's resume (RU / EN / AR).
 * Uses Business English for EN, natural Russian for RU, and Modern Standard Arabic (MSA) for AR.
 */
window.CLOUD_RESUME_TRANSLATIONS = {
    en: {
        meta: {
            title: "Karim Haddad — Principal Cloud & Platform Security Architect",
            description: "Executive technical resume of Karim Haddad, Principal Cloud & Platform Security Architect in Dubai, UAE."
        },
        nav: {
            overview: "Overview",
            skills: "Architecture",
            experience: "Experience",
            projects: "Blueprints",
            credentials: "Credentials",
            menuOpen: "Open menu",
            menuClose: "Close menu"
        },
        actions: {
            downloadPdf: "Download PDF",
            printAria: "Export resume to PDF",
            backToTop: "Back to top",
            copy: "Copy",
            copied: "Copied to clipboard",
            emailLabel: "Email",
            phoneLabel: "Direct Phone",
            githubLabel: "GitHub",
            websiteLabel: "Architecture Notes"
        },
        hero: {
            brandCode: "KH // ARCH",
            status: "Principal Advisory Open",
            name: "Karim Haddad",
            role: "Principal Cloud & Platform Security Architect",
            location: "Dubai, United Arab Emirates",
            summary:
                "Principal Cloud Architect with 9+ years designing zero-trust Kubernetes platforms, multi-region FinTech infrastructure, and automated DevSecOps pipelines across MENA and Europe. Focused on high availability, eBPF observability, and cost-efficient cloud resilience."
        },
        metrics: [
            { value: "9+", label: "Years Architecture" },
            { value: "99.995%", label: "Production SLA" },
            { value: "18k+", label: "Peak RPS Handled" },
            { value: "-28%", label: "Cloud Spend Saved" }
        ],
        sections: {
            skills: "Technical Stack & Architecture",
            experience: "Career Timeline",
            projects: "Platform Blueprints & Systems",
            contact: "Direct Channels",
            credentials: "Education & Certifications",
            languages: "Languages",
            traits: "Engineering Leadership"
        },
        skillFilters: [
            { id: "all", label: "All Domains" },
            { id: "cloud", label: "Cloud & K8s" },
            { id: "security", label: "Security & IaC" },
            { id: "systems", label: "Systems & SRE" }
        ],
        skills: [
            {
                icon: "k8s",
                name: "Kubernetes & Service Mesh",
                category: "cloud",
                level: 97,
                description: "Multi-cluster EKS/GKE federation, Cilium eBPF networking, and Istio mTLS traffic policies.",
                tags: ["Kubernetes", "Cilium", "Helm"]
            },
            {
                icon: "iac",
                name: "Terraform & GitOps",
                category: "security",
                level: 96,
                description: "Modular Infrastructure as Code, ArgoCD progressive delivery, and drift remediation.",
                tags: ["Terraform", "ArgoCD", "GitOps"]
            },
            {
                icon: "cloud",
                name: "Multi-Region Cloud (AWS / GCP)",
                category: "cloud",
                level: 95,
                description: "Active-active VPC topologies, global Anycast routing, and FinOps compute optimization.",
                tags: ["AWS", "GCP", "FinOps"]
            },
            {
                icon: "sre",
                name: "Observability & SRE",
                category: "systems",
                level: 94,
                description: "OpenTelemetry tracing, Prometheus federation, SLO error budgets, and chaos drills.",
                tags: ["OpenTelemetry", "Prometheus", "Grafana"]
            },
            {
                icon: "linux",
                name: "Linux Kernel & Hardening",
                category: "systems",
                level: 93,
                description: "CIS benchmark server hardening, systemd isolation, kernel tuning, and eBPF diagnostics.",
                tags: ["Linux", "eBPF", "CIS"]
            },
            {
                icon: "shield",
                name: "Zero-Trust & DevSecOps",
                category: "security",
                level: 91,
                description: "HashiCorp Vault secrets engines, Kyverno policy-as-code, SBOM signing, and SOC2 gates.",
                tags: ["Vault", "Kyverno", "Zero-Trust"]
            },
            {
                icon: "code",
                name: "Go & Python Automation",
                category: "systems",
                level: 88,
                description: "Custom Kubernetes operators, CLI tooling, and automated disaster-recovery runners.",
                tags: ["Go", "Python", "Operators"]
            },
            {
                icon: "db",
                name: "PostgreSQL & Distributed Data",
                category: "cloud",
                level: 89,
                description: "Patroni HA clusters, cross-region PITR replication, Redis Sentinel, and Kafka tuning.",
                tags: ["PostgreSQL", "Patroni", "Kafka"]
            }
        ],
        experiences: [
            {
                period: "2022 — 2026",
                badge: "Current",
                role: "Principal Platform Architect",
                company: "Meridian Cloud Pay",
                location: "Dubai, DIFC",
                bullets: [
                    "Architected multi-region active-active Kubernetes payment clusters sustaining 18,000+ RPS at 99.995% availability SLA with automated regional failover under 12 seconds.",
                    "Deployed Zero-Trust mTLS service mesh, Vault dynamic secrets, and automated SOC2 / ISO-27001 compliance gates while reducing annual cloud infrastructure spend by 28%."
                ]
            },
            {
                period: "2019 — 2022",
                badge: "3 yrs",
                role: "Senior Site Reliability & DevOps Engineer",
                company: "Aurelia Data Systems",
                location: "Abu Dhabi",
                bullets: [
                    "Migrated 45 legacy microservices onto Terraform-provisioned AWS EKS clusters with ArgoCD GitOps workflows, cutting release lead time from 3 days to 14 minutes.",
                    "Engineered unified Prometheus, Grafana, and OpenTelemetry observability pipelines that reduced production incident MTTR by 62%."
                ]
            },
            {
                period: "2017 — 2019",
                badge: "2 yrs",
                role: "Systems & Linux Infrastructure Engineer",
                company: "CedarTech Solutions",
                location: "Amman / Dubai",
                bullets: [
                    "Managed hardened RHEL and Ubuntu server fleets, automated Ansible baseline provisioning, and maintained high-availability PostgreSQL replication."
                ]
            }
        ],
        projects: [
            {
                status: "PRODUCTION",
                year: "2025",
                title: "ZeroTrust-K8s Blueprint",
                description:
                    "Opinionated Terraform, Cilium eBPF, and Kyverno policy-as-code starter platform engineered for regulated financial workloads.",
                tags: ["Terraform", "Cilium", "Kyverno"]
            },
            {
                status: "OPEN SOURCE",
                year: "2024",
                title: "PulseMetrics eBPF Collector",
                description:
                    "Lightweight Go and eBPF telemetry daemon exporting sub-millisecond container network latency histograms to Prometheus.",
                tags: ["Go", "eBPF", "Prometheus"]
            },
            {
                status: "ENTERPRISE",
                year: "2023",
                title: "FinVault DR Orchestrator",
                description:
                    "Automated cross-region PostgreSQL and Redis disaster-recovery failover drill runner with verifiable RPO/RTO reporting.",
                tags: ["PostgreSQL", "Python", "DR Drills"]
            }
        ],
        contact: {
            email: "karim.haddad@cloudmesh-arch.ae",
            phone: "+971 50 418 7290",
            github: "github.com/khaddad-cloud",
            website: "khaddad.ae"
        },
        credentials: [
            {
                type: "Certification",
                year: "2023",
                title: "CNCF CKS & CKA",
                issuer: "Certified Kubernetes Security Specialist & Administrator"
            },
            {
                type: "Certification",
                year: "2022",
                title: "AWS Solutions Architect — Professional",
                issuer: "Amazon Web Services"
            },
            {
                type: "Certification",
                year: "2021",
                title: "HashiCorp Terraform Authoring Pro",
                issuer: "HashiCorp"
            },
            {
                type: "Degree",
                year: "2013 — 2017",
                title: "B.Sc. in Computer Engineering",
                issuer: "Jordan University of Science and Technology"
            }
        ],
        languages: [
            { name: "Arabic", level: "Native", code: "AR" },
            { name: "English", level: "C2 · Fluent", code: "EN" },
            { name: "French", level: "B2 · Upper-Int.", code: "FR" },
            { name: "Russian", level: "B1 · Intermediate", code: "RU" }
        ],
        traits: [
            "Architecture Governance",
            "Incident Command",
            "FinOps Optimization",
            "Platform Enablement",
            "Security by Design",
            "Technical Mentorship"
        ],
        footerNote: "Karim Haddad · Principal Cloud & Platform Security Architect · Print & PDF Ready"
    },

    ru: {
        meta: {
            title: "Карим Хаддад — Главный архитектор облачных платформ и безопасности",
            description: "Резюме Карима Хаддада, главного архитектора облачных платформ и DevSecOps в Дубае, ОАЭ."
        },
        nav: {
            overview: "Обзор",
            skills: "Архитектура",
            experience: "Опыт",
            projects: "Системы",
            credentials: "Сертификаты",
            menuOpen: "Открыть меню",
            menuClose: "Закрыть меню"
        },
        actions: {
            downloadPdf: "Скачать PDF",
            printAria: "Экспортировать резюме в PDF",
            backToTop: "Наверх",
            copy: "Копировать",
            copied: "Скопировано в буфер обмена",
            emailLabel: "Эл. почта",
            phoneLabel: "Телефон",
            githubLabel: "GitHub",
            websiteLabel: "Сайт"
        },
        hero: {
            brandCode: "KH // ARCH",
            status: "Открыт к консалтингу",
            name: "Карим Хаддад",
            role: "Главный архитектор облачных платформ и безопасности",
            location: "Дубай, Объединённые Арабские Эмираты",
            summary:
                "Облачный архитектор с опытом более 9 лет в построении отказоустойчивых Kubernetes-платформ с архитектурой Zero-Trust, мультирегиональной финтех-инфраструктуры и автоматизированных DevSecOps-конвейеров в регионе MENA и Европе."
        },
        metrics: [
            { value: "9+", label: "Лет в архитектуре" },
            { value: "99.995%", label: "Целевой SLA" },
            { value: "18k+", label: "Пиковая нагрузка RPS" },
            { value: "-28%", label: "Снижение затрат Cloud" }
        ],
        sections: {
            skills: "Технологический стек и архитектура",
            experience: "Карьерный путь",
            projects: "Архитектурные проекты",
            contact: "Каналы связи",
            credentials: "Образование и сертификации",
            languages: "Языки",
            traits: "Инженерное лидерство"
        },
        skillFilters: [
            { id: "all", label: "Все домены" },
            { id: "cloud", label: "Облако и K8s" },
            { id: "security", label: "Безопасность и IaC" },
            { id: "systems", label: "Системы и SRE" }
        ],
        skills: [
            {
                icon: "k8s",
                name: "Kubernetes и Service Mesh",
                category: "cloud",
                level: 97,
                description: "Мультикластерная федерация EKS/GKE, сеть Cilium eBPF и политики трафика Istio mTLS.",
                tags: ["Kubernetes", "Cilium", "Helm"]
            },
            {
                icon: "iac",
                name: "Terraform и GitOps",
                category: "security",
                level: 96,
                description: "Модульный Infrastructure as Code, прогрессивная доставка ArgoCD и контроль дрейфа конфигураций.",
                tags: ["Terraform", "ArgoCD", "GitOps"]
            },
            {
                icon: "cloud",
                name: "Мультирегиональные облака (AWS / GCP)",
                category: "cloud",
                level: 95,
                description: "Активно-активные VPC-топологии, глобальная маршрутизация Anycast и оптимизация FinOps.",
                tags: ["AWS", "GCP", "FinOps"]
            },
            {
                icon: "sre",
                name: "Наблюдаемость и SRE",
                category: "systems",
                level: 94,
                description: "Трассировка OpenTelemetry, федерация Prometheus, бюджеты ошибок SLO и chaos-учения.",
                tags: ["OpenTelemetry", "Prometheus", "Grafana"]
            },
            {
                icon: "linux",
                name: "Ядро Linux и харденинг",
                category: "systems",
                level: 93,
                description: "Защита серверов по стандартам CIS, изоляция systemd, тюнинг ядра и диагностика eBPF.",
                tags: ["Linux", "eBPF", "CIS"]
            },
            {
                icon: "shield",
                name: "Zero-Trust и DevSecOps",
                category: "security",
                level: 91,
                description: "Управление секретами в HashiCorp Vault, политики Kyverno, подпись SBOM и проверки SOC2.",
                tags: ["Vault", "Kyverno", "Zero-Trust"]
            },
            {
                icon: "code",
                name: "Автоматизация на Go и Python",
                category: "systems",
                level: 88,
                description: "Разработка операторов Kubernetes, CLI-утилит и сценариев аварийного переключения.",
                tags: ["Go", "Python", "Operators"]
            },
            {
                icon: "db",
                name: "PostgreSQL и распределённые данные",
                category: "cloud",
                level: 89,
                description: "Кластеры высокой доступности Patroni, кросс-региональная репликация, Redis Sentinel и Kafka.",
                tags: ["PostgreSQL", "Patroni", "Kafka"]
            }
        ],
        experiences: [
            {
                period: "2022 — 2026",
                badge: "Текущая",
                role: "Главный архитектор платформ (Principal)",
                company: "Meridian Cloud Pay",
                location: "Дубай, DIFC",
                bullets: [
                    "Спроектировал активно-активные мультирегиональные Kubernetes-кластеры платёжного шлюза на 18 000+ RPS с SLA 99.995% и автоматическим аварийным переключением менее чем за 12 секунд.",
                    "Внедрил Zero-Trust mTLS service mesh, динамические секреты Vault и непрерывный аудит SOC2 / ISO-27001, сократив годовые расходы на облако на 28%."
                ]
            },
            {
                period: "2019 — 2022",
                badge: "3 года",
                role: "Старший SRE и DevOps-инженер",
                company: "Aurelia Data Systems",
                location: "Абу-Даби",
                bullets: [
                    "Перенёс 45 монолитных и легаси-сервисов на кластеры AWS EKS под управлением Terraform и ArgoCD GitOps, сократив время выкладки релизов с 3 дней до 14 минут.",
                    "Построил единый стек наблюдаемости Prometheus, Grafana и OpenTelemetry, снизив среднее время устранения инцидентов (MTTR) на 62%."
                ]
            },
            {
                period: "2017 — 2019",
                badge: "2 года",
                role: "Инженер Linux-инфраструктуры и систем",
                company: "CedarTech Solutions",
                location: "Амман / Дубай",
                bullets: [
                    "Администрировал защищённые парки серверов RHEL и Ubuntu, автоматизировал конфигурацию через Ansible и сопровождал отказоустойчивую репликацию PostgreSQL."
                ]
            }
        ],
        projects: [
            {
                status: "PRODUCTION",
                year: "2025",
                title: "ZeroTrust-K8s Blueprint",
                description:
                    "Эталонная платформа на базе Terraform, Cilium eBPF и политик Kyverno для регулируемых финансовых нагрузок.",
                tags: ["Terraform", "Cilium", "Kyverno"]
            },
            {
                status: "OPEN SOURCE",
                year: "2024",
                title: "PulseMetrics eBPF Collector",
                description:
                    "Лёгкий демон телеметрии на Go и eBPF для экспорта гистограмм сетевых задержек контейнеров в Prometheus.",
                tags: ["Go", "eBPF", "Prometheus"]
            },
            {
                status: "ENTERPRISE",
                year: "2023",
                title: "FinVault DR Orchestrator",
                description:
                    "Автоматизированный оркестратор учений по аварийному восстановлению PostgreSQL и Redis с отчётами RPO/RTO.",
                tags: ["PostgreSQL", "Python", "DR Drills"]
            }
        ],
        contact: {
            email: "karim.haddad@cloudmesh-arch.ae",
            phone: "+971 50 418 7290",
            github: "github.com/khaddad-cloud",
            website: "khaddad.ae"
        },
        credentials: [
            {
                type: "Сертификат",
                year: "2023",
                title: "CNCF CKS & CKA",
                issuer: "Сертифицированный специалист по безопасности и администрированию Kubernetes"
            },
            {
                type: "Сертификат",
                year: "2022",
                title: "AWS Solutions Architect — Professional",
                issuer: "Amazon Web Services"
            },
            {
                type: "Сертификат",
                year: "2021",
                title: "HashiCorp Terraform Authoring Pro",
                issuer: "HashiCorp"
            },
            {
                type: "Диплом",
                year: "2013 — 2017",
                title: "Бакалавр компьютерной инженерии",
                issuer: "Иорданский университет науки и технологий"
            }
        ],
        languages: [
            { name: "Арабский", level: "Родной", code: "AR" },
            { name: "Английский", level: "C2 · Свободно", code: "EN" },
            { name: "Французский", level: "B2 · Выше среднего", code: "FR" },
            { name: "Русский", level: "B1 · Средний", code: "RU" }
        ],
        traits: [
            "Архитектурный надзор",
            "Управление инцидентами",
            "Оптимизация FinOps",
            "Платформенная инженерия",
            "Безопасность по умолчанию",
            "Техническое менторство"
        ],
        footerNote: "Карим Хаддад · Главный архитектор облачных платформ · Готово к экспорту в PDF"
    },

    ar: {
        meta: {
            title: "كريم حداد — مهندس أول للبنية السحابية وأمن المنصات",
            description: "السيرة الذاتية التنفيذية لكريم حداد، مهندس أول للبنية السحابية وأمن المنصات في دبي، الإمارات العربية المتحدة."
        },
        nav: {
            overview: "نظرة عامة",
            skills: "البنية التقنية",
            experience: "الخبرات",
            projects: "المشاريع",
            credentials: "الشهادات",
            menuOpen: "فتح القائمة",
            menuClose: "إغلاق القائمة"
        },
        actions: {
            downloadPdf: "تحميل PDF",
            printAria: "تصدير السيرة الذاتية بصيغة PDF",
            backToTop: "العودة إلى الأعلى",
            copy: "نسخ",
            copied: "تم النسخ إلى الحافظة",
            emailLabel: "البريد الإلكتروني",
            phoneLabel: "الهاتف المباشر",
            githubLabel: "GitHub",
            websiteLabel: "الموقع المهني"
        },
        hero: {
            brandCode: "KH // ARCH",
            status: "متاح للاستشارات المعمارية",
            name: "كريم حداد",
            role: "مهندس أول للبنية السحابية وأمن المنصات",
            location: "دبي، الإمارات العربية المتحدة",
            summary:
                "مهندس معماري للبنية السحابية بخبرة تزيد عن 9 سنوات في تصميم منصات Kubernetes عالية الاعتمادية وفق نموذج الثقة الصفرية (Zero-Trust)، والبنى التحتية متعددة المناطق للتقنية المالية، وخطوط DevSecOps المؤتمتة في منطقة الشرق الأوسط وأوروبا."
        },
        metrics: [
            { value: "+9", label: "سنوات في الهندسة المعمارية" },
            { value: "99.995%", label: "اتفاقية مستوى الخدمة" },
            { value: "+18k", label: "طلب في الثانية" },
            { value: "-28%", label: "خفض التكلفة السحابية" }
        ],
        sections: {
            skills: "المكدس التقني والهندسة المعمارية",
            experience: "المسيرة المهنية",
            projects: "مخططات المنصات والأنظمة",
            contact: "قنوات التواصل المباشر",
            credentials: "التعليم والشهادات المهنية",
            languages: "اللغات",
            traits: "القيادة الهندسية"
        },
        skillFilters: [
            { id: "all", label: "جميع المجالات" },
            { id: "cloud", label: "السحابة و K8s" },
            { id: "security", label: "الأمن و IaC" },
            { id: "systems", label: "الأنظمة و SRE" }
        ],
        skills: [
            {
                icon: "k8s",
                name: "Kubernetes وشبكة الخدمات",
                category: "cloud",
                level: 97,
                description: "توحيد عناقيد EKS/GKE المتعددة، وشبكات Cilium eBPF، وسياسات التشفير المتبادل Istio mTLS.",
                tags: ["Kubernetes", "Cilium", "Helm"]
            },
            {
                icon: "iac",
                name: "Terraform ومنهجية GitOps",
                category: "security",
                level: 96,
                description: "بنية تحتية معيارية كشفرة برمجية، ونشر تدريجي عبر ArgoCD، ومعالجة انحراف الإعدادات.",
                tags: ["Terraform", "ArgoCD", "GitOps"]
            },
            {
                icon: "cloud",
                name: "السحابة متعددة المناطق (AWS / GCP)",
                category: "cloud",
                level: 95,
                description: "تصميم شبكات VPC النشطة المتزامنة، وتوجيه Anycast العالمي، وتحسين التكلفة FinOps.",
                tags: ["AWS", "GCP", "FinOps"]
            },
            {
                icon: "sre",
                name: "المراقبة وهندسة الاعتمادية SRE",
                category: "systems",
                level: 94,
                description: "تتبع OpenTelemetry، وتجميع Prometheus، وميزانيات الأخطاء SLO، واختبارات المرونة.",
                tags: ["OpenTelemetry", "Prometheus", "Grafana"]
            },
            {
                icon: "linux",
                name: "نواة Linux وتحصين الأنظمة",
                category: "systems",
                level: 93,
                description: "تحصين الخوادم وفق معايير CIS، وعزل خدمات systemd، وضبط النواة، وتشخيص eBPF.",
                tags: ["Linux", "eBPF", "CIS"]
            },
            {
                icon: "shield",
                name: "أمن الثقة الصفرية و DevSecOps",
                category: "security",
                level: 91,
                description: "إدارة الأسرار عبر HashiCorp Vault، وسياسات Kyverno، وتوقيع الحزم وضوابط SOC2.",
                tags: ["Vault", "Kyverno", "Zero-Trust"]
            },
            {
                icon: "code",
                name: "الأتمتة بلغة Go و Python",
                category: "systems",
                level: 88,
                description: "تطوير مشغلات Kubernetes مخصصة، وأدوات سطر الأوامر، ومنصات التعافي التلقائي.",
                tags: ["Go", "Python", "Operators"]
            },
            {
                icon: "db",
                name: "PostgreSQL والبيانات الموزعة",
                category: "cloud",
                level: 89,
                description: "عناقيد Patroni عالية التوافر، والنسخ المتماثل عبر المناطق، وضبط Redis Sentinel و Kafka.",
                tags: ["PostgreSQL", "Patroni", "Kafka"]
            }
        ],
        experiences: [
            {
                period: "2022 — 2026",
                badge: "الحالي",
                role: "مهندس معماري رئيسي للمنصات",
                company: "Meridian Cloud Pay",
                location: "دبي، مركز دبي المالي العالمي",
                bullets: [
                    "صمّم عناقيد Kubernetes نشطة متعددة المناطق لبوابة المدفوعات بقدرة تتجاوز 18,000 طلب في الثانية، واتفاقية توافر 99.995% مع تحول تلقائي عند الأعطال خلال أقل من 12 ثانية.",
                    "طبّق شبكة خدمات Zero-Trust mTLS وإدارة الأسرار الديناميكية عبر Vault وضوابط الامتثال المستمر SOC2 / ISO-27001 مع خفض الإنفاق السحابي السنوي بنسبة 28%."
                ]
            },
            {
                period: "2019 — 2022",
                badge: "3 سنوات",
                role: "مهندس أول لاعتمادية المواقع و DevOps",
                company: "Aurelia Data Systems",
                location: "أبوظبي",
                bullets: [
                    "نقل 45 خدمة برمجية إلى عناقيد AWS EKS المُدارة بواسطة Terraform ومسارات ArgoCD GitOps، مما قلّص زمن إطلاق الإصدارات من 3 أيام إلى 14 دقيقة.",
                    "بنى منظومة مراقبة موحدة باستخدام Prometheus و Grafana و OpenTelemetry، مما خفّض متوسط زمن استعادة الخدمة (MTTR) بنسبة 62%."
                ]
            },
            {
                period: "2017 — 2019",
                badge: "سنتان",
                role: "مهندس أنظمة وبنية تحتية Linux",
                company: "CedarTech Solutions",
                location: "عمّان / دبي",
                bullets: [
                    "أدار أساطيل خوادم RHEL و Ubuntu المحصّنة، وأتمت التهيئة القياسية باستخدام Ansible، وأشرف على النسخ المتماثل عالي التوافر لقواعد بيانات PostgreSQL."
                ]
            }
        ],
        projects: [
            {
                status: "إنتاجي",
                year: "2025",
                title: "ZeroTrust-K8s Blueprint",
                description:
                    "منصة تأسيسية معتمدة على Terraform و Cilium eBPF وسياسات Kyverno مصممة لأحمال العمل المالية المنظمة.",
                tags: ["Terraform", "Cilium", "Kyverno"]
            },
            {
                status: "مفتوح المصدر",
                year: "2024",
                title: "PulseMetrics eBPF Collector",
                description:
                    "وكيل قياس خفيف بلغة Go وتقنية eBPF لتصدير مخططات زمن استجابة شبكات الحاويات بدقة عالية إلى Prometheus.",
                tags: ["Go", "eBPF", "Prometheus"]
            },
            {
                status: "مؤسسي",
                year: "2023",
                title: "FinVault DR Orchestrator",
                description:
                    "منسق مؤتمت لاختبارات التعافي من الكوارث لقواعد بيانات PostgreSQL و Redis عبر المناطق مع تقارير RPO/RTO موثقة.",
                tags: ["PostgreSQL", "Python", "DR Drills"]
            }
        ],
        contact: {
            email: "karim.haddad@cloudmesh-arch.ae",
            phone: "+971 50 418 7290",
            github: "github.com/khaddad-cloud",
            website: "khaddad.ae"
        },
        credentials: [
            {
                type: "شهادة مهنية",
                year: "2023",
                title: "CNCF CKS & CKA",
                issuer: "أخصائي أمن ومسؤول معتمد لنظام Kubernetes"
            },
            {
                type: "شهادة مهنية",
                year: "2022",
                title: "AWS Solutions Architect — Professional",
                issuer: "Amazon Web Services"
            },
            {
                type: "شهادة مهنية",
                year: "2021",
                title: "HashiCorp Terraform Authoring Pro",
                issuer: "HashiCorp"
            },
            {
                type: "درجة علمية",
                year: "2013 — 2017",
                title: "بكالوريوس في هندسة الحاسوب",
                issuer: "جامعة العلوم والتكنولوجيا الأردنية"
            }
        ],
        languages: [
            { name: "العربية", level: "اللغة الأم", code: "AR" },
            { name: "الإنجليزية", level: "C2 · إتقان تام", code: "EN" },
            { name: "الفرنسية", level: "B2 · فوق المتوسط", code: "FR" },
            { name: "الروسية", level: "B1 · متوسط", code: "RU" }
        ],
        traits: [
            "الحوكمة المعمارية",
            "قيادة إدارة الحوادث",
            "تحسين تكاليف السحابة",
            "تمكين فرق التطوير",
            "الأمن بالتصميم",
            "التوجيه الهندسي"
        ],
        footerNote: "كريم حداد · مهندس أول للبنية السحابية وأمن المنصات · مهيأة للطباعة والتصدير بصيغة PDF"
    }
};
