document.addEventListener("DOMContentLoaded", () => {
    const TRANSLATIONS = window.CLOUD_RESUME_TRANSLATIONS || {};
    const SUPPORTED_LANGS = ["ru", "en", "ar"];
    const STORAGE_KEY = "karim-resume-lang";

    let currentLang = "en";
    let activeDomain = "all";
    let toastTimer = null;

    const SVG_NS = "http://www.w3.org/2000/svg";

    const ICON_PATHS = {
        k8s: [
            ["polygon", { points: "12 2 20 7 20 17 12 22 4 17 4 7 12 2" }],
            ["circle", { cx: "12", cy: "12", r: "3" }]
        ],
        iac: [
            ["rect", { x: "3", y: "3", width: "7", height: "7", rx: "1" }],
            ["rect", { x: "14", y: "3", width: "7", height: "7", rx: "1" }],
            ["rect", { x: "14", y: "14", width: "7", height: "7", rx: "1" }],
            ["path", { d: "M6.5 10v4a2 2 0 0 0 2 2H14" }]
        ],
        cloud: [
            ["path", { d: "M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" }]
        ],
        sre: [
            ["polyline", { points: "22 12 18 12 15 21 9 3 6 12 2 12" }]
        ],
        linux: [
            ["polyline", { points: "4 17 10 11 4 5" }],
            ["line", { x1: "12", y1: "19", x2: "20", y2: "19" }]
        ],
        shield: [
            ["path", { d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" }],
            ["path", { d: "m9 12 2 2 4-4" }]
        ],
        code: [
            ["polyline", { points: "16 18 22 12 16 6" }],
            ["polyline", { points: "8 6 2 12 8 18" }]
        ],
        db: [
            ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3" }],
            ["path", { d: "M3 5v14a9 3 0 0 0 18 0V5" }],
            ["path", { d: "M3 12a9 3 0 0 0 18 0" }]
        ]
    };

    const el = {
        metaTitle: document.getElementById("meta-title"),
        metaDescription: document.getElementById("meta-description"),
        brandCode: document.getElementById("brand-code"),
        heroStatus: document.getElementById("hero-status"),
        heroLocation: document.getElementById("hero-location"),
        heroName: document.getElementById("hero-name"),
        heroRole: document.getElementById("hero-role"),
        heroSummary: document.getElementById("hero-summary"),
        heroMetrics: document.getElementById("hero-metrics"),
        candidatePhoto: document.getElementById("candidate-photo"),
        avatarFallback: document.getElementById("avatar-fallback"),
        headingSkills: document.getElementById("heading-skills"),
        headingExperience: document.getElementById("heading-experience"),
        headingProjects: document.getElementById("heading-projects"),
        headingContact: document.getElementById("heading-contact"),
        headingCredentials: document.getElementById("heading-credentials"),
        headingLanguages: document.getElementById("heading-languages"),
        headingTraits: document.getElementById("heading-traits"),
        skillFilters: document.getElementById("skill-filters"),
        skillsMatrix: document.getElementById("skills-matrix"),
        experienceList: document.getElementById("experience-list"),
        projectsList: document.getElementById("projects-list"),
        credentialsList: document.getElementById("credentials-list"),
        languagesList: document.getElementById("languages-list"),
        traitsList: document.getElementById("traits-list"),
        labelEmail: document.getElementById("label-email"),
        valueEmail: document.getElementById("value-email"),
        contactEmailLink: document.getElementById("contact-email-link"),
        labelPhone: document.getElementById("label-phone"),
        valuePhone: document.getElementById("value-phone"),
        contactPhoneLink: document.getElementById("contact-phone-link"),
        labelGithub: document.getElementById("label-github"),
        valueGithub: document.getElementById("value-github"),
        labelWebsite: document.getElementById("label-website"),
        valueWebsite: document.getElementById("value-website"),
        footerNote: document.getElementById("footer-note"),
        pdfExportBtn: document.getElementById("pdf-export-btn"),
        pdfBtnLabel: document.getElementById("pdf-btn-label"),
        pdfExportMobileBtn: document.getElementById("pdf-export-mobile-btn"),
        pdfBtnMobileLabel: document.getElementById("pdf-btn-mobile-label"),
        mobileMenuBtn: document.getElementById("mobile-menu-btn"),
        mobileDrawer: document.getElementById("mobile-drawer"),
        backToTop: document.getElementById("back-to-top"),
        toast: document.getElementById("toast")
    };

    const langButtons = document.querySelectorAll(".lang-btn");
    const navLinks = document.querySelectorAll("[data-nav]");
    const copyButtons = document.querySelectorAll(".copy-action");

    function createNode(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined && text !== null) node.textContent = text;
        return node;
    }

    function createTechSvg(iconKey) {
        const svg = document.createElementNS(SVG_NS, "svg");
        svg.setAttribute("viewBox", "0 0 24 24");
        svg.setAttribute("fill", "none");
        svg.setAttribute("stroke", "currentColor");
        svg.setAttribute("stroke-width", "1.9");
        svg.setAttribute("stroke-linecap", "round");
        svg.setAttribute("stroke-linejoin", "round");
        svg.setAttribute("aria-hidden", "true");

        const shapes = ICON_PATHS[iconKey] || ICON_PATHS.cloud;
        shapes.forEach(([shapeTag, attrs]) => {
            const shape = document.createElementNS(SVG_NS, shapeTag);
            Object.entries(attrs).forEach(([k, v]) => shape.setAttribute(k, v));
            svg.appendChild(shape);
        });
        return svg;
    }

    function renderMetrics(metrics) {
        if (!el.heroMetrics) return;
        el.heroMetrics.replaceChildren();
        metrics.forEach((m) => {
            const tile = createNode("div", "metric-tile");
            tile.appendChild(createNode("div", "metric-value", m.value));
            tile.appendChild(createNode("div", "metric-label", m.label));
            el.heroMetrics.appendChild(tile);
        });
    }

    function renderSkillFilters(filters) {
        if (!el.skillFilters) return;
        el.skillFilters.replaceChildren();
        filters.forEach((f) => {
            const btn = createNode("button", "domain-tab", f.label);
            btn.type = "button";
            btn.setAttribute("role", "tab");
            btn.dataset.domain = f.id;
            const active = f.id === activeDomain;
            btn.classList.toggle("active", active);
            btn.setAttribute("aria-selected", String(active));
            btn.addEventListener("click", () => {
                activeDomain = f.id;
                applyDomainFilter();
            });
            el.skillFilters.appendChild(btn);
        });
    }

    function renderSkills(skills) {
        if (!el.skillsMatrix) return;
        el.skillsMatrix.replaceChildren();
        const sectionVisible =
            el.skillsMatrix.closest(".section-block")?.classList.contains("is-visible") ||
            window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        skills.forEach((skill) => {
            const box = createNode("article", "skill-box");
            box.dataset.domain = skill.category;
            box.style.setProperty("--target-level", `${skill.level}%`);
            if (sectionVisible) {
                box.classList.add("bar-animated");
            }

            const top = createNode("div", "skill-box-top");
            const idGroup = createNode("div", "skill-id-group");
            const svgWrap = createNode("span", "skill-svg-wrap");
            svgWrap.appendChild(createTechSvg(skill.icon));
            idGroup.appendChild(svgWrap);
            idGroup.appendChild(createNode("h3", "skill-box-name", skill.name));

            top.appendChild(idGroup);
            top.appendChild(createNode("span", "skill-score", `${skill.level}%`));

            const track = createNode("div", "skill-meter-track");
            track.setAttribute("role", "progressbar");
            track.setAttribute("aria-valuenow", String(skill.level));
            track.setAttribute("aria-valuemin", "0");
            track.setAttribute("aria-valuemax", "100");
            track.setAttribute("aria-label", skill.name);
            track.appendChild(createNode("div", "skill-meter-fill"));

            const chipRow = createNode("div", "skill-chip-row");
            skill.tags.forEach((tag) => {
                chipRow.appendChild(createNode("span", "skill-chip", tag));
            });

            box.appendChild(top);
            box.appendChild(createNode("p", "skill-box-desc", skill.description));
            box.appendChild(track);
            box.appendChild(chipRow);
            el.skillsMatrix.appendChild(box);
        });

        applyDomainFilter();
    }

    function applyDomainFilter() {
        const tabs = el.skillFilters?.querySelectorAll(".domain-tab") || [];
        tabs.forEach((tab) => {
            const active = tab.dataset.domain === activeDomain;
            tab.classList.toggle("active", active);
            tab.setAttribute("aria-selected", String(active));
        });

        const boxes = el.skillsMatrix?.querySelectorAll(".skill-box") || [];
        boxes.forEach((box) => {
            const visible = activeDomain === "all" || box.dataset.domain === activeDomain;
            box.hidden = !visible;
            if (visible) {
                requestAnimationFrame(() => box.classList.add("bar-animated"));
            }
        });
    }

    function renderExperiences(experiences) {
        if (!el.experienceList) return;
        el.experienceList.replaceChildren();
        experiences.forEach((exp) => {
            const card = createNode("article", "timeline-card");

            const top = createNode("div", "timeline-top");
            const left = createNode("div");
            left.appendChild(createNode("h3", "timeline-role", exp.role));
            left.appendChild(createNode("div", "timeline-company", `${exp.company} · ${exp.location}`));

            const badges = createNode("div", "timeline-badges");
            badges.appendChild(createNode("span", "timeline-period", exp.period));
            if (exp.badge) {
                badges.appendChild(createNode("span", "timeline-tag", exp.badge));
            }

            top.appendChild(left);
            top.appendChild(badges);
            card.appendChild(top);

            const ul = createNode("ul", "timeline-bullets");
            exp.bullets.forEach((b) => {
                ul.appendChild(createNode("li", null, b));
            });
            card.appendChild(ul);
            el.experienceList.appendChild(card);
        });
    }

    function renderProjects(projects) {
        if (!el.projectsList) return;
        el.projectsList.replaceChildren();
        projects.forEach((proj) => {
            const card = createNode("article", "blueprint-card");

            const head = createNode("div", "blueprint-head");
            head.appendChild(createNode("span", "blueprint-status", proj.status));
            head.appendChild(createNode("span", "blueprint-year", proj.year));

            card.appendChild(head);
            card.appendChild(createNode("h3", "blueprint-title", proj.title));
            card.appendChild(createNode("p", "blueprint-desc", proj.description));

            const chips = createNode("div", "skill-chip-row");
            proj.tags.forEach((t) => chips.appendChild(createNode("span", "skill-chip", t)));
            card.appendChild(chips);

            el.projectsList.appendChild(card);
        });
    }

    function renderCredentials(credentials) {
        if (!el.credentialsList) return;
        el.credentialsList.replaceChildren();
        credentials.forEach((cred) => {
            const item = createNode("article", "credential-item");
            const meta = createNode("div", "credential-meta");
            meta.appendChild(createNode("span", "credential-type", cred.type));
            meta.appendChild(createNode("span", "credential-year", cred.year));
            item.appendChild(meta);
            item.appendChild(createNode("h3", "credential-title", cred.title));
            item.appendChild(createNode("p", "credential-issuer", cred.issuer));
            el.credentialsList.appendChild(item);
        });
    }

    function renderLanguages(languages) {
        if (!el.languagesList) return;
        el.languagesList.replaceChildren();
        languages.forEach((item) => {
            const row = createNode("div", "lang-entry");
            const left = createNode("div", "lang-entry-left");
            left.appendChild(createNode("span", "lang-badge-code", item.code));
            left.appendChild(createNode("span", "lang-entry-name", item.name));
            row.appendChild(left);
            row.appendChild(createNode("span", "lang-entry-level", item.level));
            el.languagesList.appendChild(row);
        });
    }

    function renderTraits(traits) {
        if (!el.traitsList) return;
        el.traitsList.replaceChildren();
        traits.forEach((t) => {
            el.traitsList.appendChild(createNode("span", "trait-tag", t));
        });
    }

    /* =========================================================
       LANGUAGE & RTL MANAGEMENT
       ========================================================= */
    function setLanguage(lang) {
        if (!SUPPORTED_LANGS.includes(lang) || !TRANSLATIONS[lang]) return;

        currentLang = lang;
        const data = TRANSLATIONS[lang];

        document.documentElement.lang = lang;
        document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

        document.title = data.meta.title;
        if (el.metaDescription) {
            el.metaDescription.setAttribute("content", data.meta.description);
        }

        el.brandCode.textContent = data.hero.brandCode;
        el.heroStatus.textContent = data.hero.status;
        el.heroLocation.textContent = data.hero.location;
        el.heroName.textContent = data.hero.name;
        el.heroRole.textContent = data.hero.role;
        el.heroSummary.textContent = data.hero.summary;

        if (el.candidatePhoto) {
            el.candidatePhoto.alt = data.hero.name;
        }

        el.headingSkills.textContent = data.sections.skills;
        el.headingExperience.textContent = data.sections.experience;
        el.headingProjects.textContent = data.sections.projects;
        el.headingContact.textContent = data.sections.contact;
        el.headingCredentials.textContent = data.sections.credentials;
        el.headingLanguages.textContent = data.sections.languages;
        el.headingTraits.textContent = data.sections.traits;

        el.labelEmail.textContent = data.actions.emailLabel;
        el.valueEmail.textContent = data.contact.email;
        el.contactEmailLink.href = `mailto:${data.contact.email}`;
        el.labelPhone.textContent = data.actions.phoneLabel;
        el.valuePhone.textContent = data.contact.phone;
        el.contactPhoneLink.href = `tel:${data.contact.phone.replace(/\s+/g, "")}`;
        el.labelGithub.textContent = data.actions.githubLabel;
        el.valueGithub.textContent = data.contact.github;
        el.labelWebsite.textContent = data.actions.websiteLabel;
        el.valueWebsite.textContent = data.contact.website;

        el.pdfBtnLabel.textContent = data.actions.downloadPdf;
        el.pdfBtnMobileLabel.textContent = data.actions.downloadPdf;
        el.pdfExportBtn.setAttribute("aria-label", data.actions.printAria);
        el.pdfExportMobileBtn.setAttribute("aria-label", data.actions.printAria);
        el.backToTop.setAttribute("aria-label", data.actions.backToTop);

        const isMenuOpen = el.mobileMenuBtn.getAttribute("aria-expanded") === "true";
        el.mobileMenuBtn.setAttribute(
            "aria-label",
            isMenuOpen ? data.nav.menuClose : data.nav.menuOpen
        );

        copyButtons.forEach((btn) => {
            const label = btn.dataset.copyTarget === "email"
                ? data.actions.emailLabel
                : data.actions.phoneLabel;
            btn.setAttribute("aria-label", `${data.actions.copy}: ${label}`);
        });

        navLinks.forEach((link) => {
            const key = link.dataset.nav;
            if (data.nav[key]) {
                link.textContent = data.nav[key];
            }
        });

        langButtons.forEach((btn) => {
            const active = btn.dataset.lang === lang;
            btn.classList.toggle("active", active);
            btn.setAttribute("aria-pressed", String(active));
        });

        renderMetrics(data.metrics);
        renderSkillFilters(data.skillFilters);
        renderSkills(data.skills);
        renderExperiences(data.experiences);
        renderProjects(data.projects);
        renderCredentials(data.credentials);
        renderLanguages(data.languages);
        renderTraits(data.traits);

        el.footerNote.textContent = data.footerNote;

        try {
            localStorage.setItem(STORAGE_KEY, lang);
        } catch {
            // Ignore storage errors in restricted contexts.
        }
    }

    langButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            setLanguage(btn.dataset.lang);
        });
    });

    /* =========================================================
       MOBILE DRAWER
       ========================================================= */
    function toggleMobileDrawer(forceOpen) {
        const open = el.mobileMenuBtn.getAttribute("aria-expanded") === "true";
        const next = typeof forceOpen === "boolean" ? forceOpen : !open;
        el.mobileMenuBtn.setAttribute("aria-expanded", String(next));
        el.mobileDrawer.hidden = !next;

        const navStrings = TRANSLATIONS[currentLang]?.nav;
        if (navStrings) {
            el.mobileMenuBtn.setAttribute(
                "aria-label",
                next ? navStrings.menuClose : navStrings.menuOpen
            );
        }
    }

    el.mobileMenuBtn?.addEventListener("click", () => toggleMobileDrawer());

    document.querySelectorAll(".mobile-nav-link").forEach((link) => {
        link.addEventListener("click", () => toggleMobileDrawer(false));
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            toggleMobileDrawer(false);
        }
    });

    /* =========================================================
       COPY TO CLIPBOARD
       ========================================================= */
    function showToast(message) {
        if (!el.toast) return;
        el.toast.textContent = message;
        el.toast.hidden = false;
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            el.toast.hidden = true;
        }, 2200);
    }

    copyButtons.forEach((btn) => {
        btn.addEventListener("click", async () => {
            const target = btn.dataset.copyTarget;
            const value = target === "email"
                ? el.valueEmail?.textContent
                : el.valuePhone?.textContent;
            if (!value) return;

            try {
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    await navigator.clipboard.writeText(value);
                } else {
                    const temp = document.createElement("textarea");
                    temp.value = value;
                    temp.setAttribute("readonly", "");
                    temp.style.position = "fixed";
                    temp.style.opacity = "0";
                    document.body.appendChild(temp);
                    temp.select();
                    document.execCommand("copy");
                    document.body.removeChild(temp);
                }
                const copiedText = TRANSLATIONS[currentLang]?.actions?.copied || "Copied";
                showToast(`${copiedText}: ${value}`);
            } catch {
                showToast(value);
            }
        });
    });

    /* =========================================================
       SCROLL REVEAL & NAVIGATION TRACKING
       ========================================================= */
    function revealAllNow() {
        document.querySelectorAll(".reveal").forEach((node) => node.classList.add("is-visible"));
        document.querySelectorAll(".skill-box").forEach((box) => box.classList.add("bar-animated"));
    }

    function initObservers() {
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const revealNodes = document.querySelectorAll(".reveal");

        if (reducedMotion || !("IntersectionObserver" in window)) {
            revealAllNow();
        } else {
            const revealObs = new IntersectionObserver(
                (entries, obs) => {
                    entries.forEach((entry) => {
                        if (!entry.isIntersecting) return;
                        entry.target.classList.add("is-visible");
                        if (entry.target.id === "skills") {
                            entry.target.querySelectorAll(".skill-box").forEach((box) => {
                                box.classList.add("bar-animated");
                            });
                        }
                        obs.unobserve(entry.target);
                    });
                },
                { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
            );
            revealNodes.forEach((node) => revealObs.observe(node));
        }

        const tracked = ["overview", "skills", "experience", "projects", "credentials"]
            .map((id) => document.getElementById(id))
            .filter(Boolean);

        if ("IntersectionObserver" in window && tracked.length) {
            const navObs = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (!entry.isIntersecting) return;
                        const activeId = entry.target.id;
                        navLinks.forEach((link) => {
                            link.classList.toggle("active", link.dataset.nav === activeId);
                        });
                    });
                },
                { rootMargin: "-25% 0px -60% 0px", threshold: 0 }
            );
            tracked.forEach((sec) => navObs.observe(sec));
        }
    }

    /* =========================================================
       BACK TO TOP, PHOTO FALLBACK & PRINT EXPORT
       ========================================================= */
    window.addEventListener(
        "scroll",
        () => {
            if (!el.backToTop) return;
            el.backToTop.hidden = window.scrollY < 320;
        },
        { passive: true }
    );

    el.backToTop?.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    if (el.candidatePhoto && el.avatarFallback) {
        el.candidatePhoto.addEventListener("error", () => {
            el.candidatePhoto.hidden = true;
            el.avatarFallback.hidden = false;
        });
    }

    function handlePrint() {
        toggleMobileDrawer(false);
        revealAllNow();
        window.print();
    }

    el.pdfExportBtn?.addEventListener("click", handlePrint);
    el.pdfExportMobileBtn?.addEventListener("click", handlePrint);
    window.addEventListener("beforeprint", revealAllNow);

    /* =========================================================
       INITIALIZE
       ========================================================= */
    let initialLang = "en";
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved && SUPPORTED_LANGS.includes(saved)) {
            initialLang = saved;
        } else {
            const browserLang = (navigator.language || "en").slice(0, 2).toLowerCase();
            if (SUPPORTED_LANGS.includes(browserLang)) {
                initialLang = browserLang;
            }
        }
    } catch {
        initialLang = "en";
    }

    setLanguage(initialLang);
    initObservers();
});
