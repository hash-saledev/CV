document.addEventListener("DOMContentLoaded", () => {
    const TRANSLATIONS = window.RESUME_TRANSLATIONS || {};
    const SUPPORTED_LANGS = ["ru", "en", "ar"];
    const STORAGE_KEY = "helena-resume-lang";

    let currentLang = "en";
    let activeSkillFilter = "all";
    let toastTimer = null;

    const elements = {
        metaTitle: document.getElementById("meta-title"),
        metaDescription: document.getElementById("meta-description"),
        brandMonogram: document.getElementById("brand-monogram"),
        brandName: document.getElementById("brand-name"),
        availabilityText: document.getElementById("availability-text"),
        candidateName: document.getElementById("candidate-name"),
        candidateRole: document.getElementById("candidate-role"),
        candidateLocation: document.getElementById("candidate-location"),
        candidatePhoto: document.getElementById("candidate-photo"),
        avatarFallback: document.getElementById("avatar-fallback"),
        profileSummary: document.getElementById("profile-summary"),
        headingProfile: document.getElementById("heading-profile"),
        headingContact: document.getElementById("heading-contact"),
        headingLanguages: document.getElementById("heading-languages"),
        headingCompetencies: document.getElementById("heading-competencies"),
        headingExperience: document.getElementById("heading-experience"),
        headingProjects: document.getElementById("heading-projects"),
        headingSkills: document.getElementById("heading-skills"),
        headingEducation: document.getElementById("heading-education"),
        labelEmail: document.getElementById("label-email"),
        valueEmail: document.getElementById("value-email"),
        contactEmailLink: document.getElementById("contact-email-link"),
        labelPhone: document.getElementById("label-phone"),
        valuePhone: document.getElementById("value-phone"),
        contactPhoneLink: document.getElementById("contact-phone-link"),
        labelPortfolio: document.getElementById("label-portfolio"),
        valuePortfolio: document.getElementById("value-portfolio"),
        languagesList: document.getElementById("languages-list"),
        competenciesList: document.getElementById("competencies-list"),
        kpiStrip: document.getElementById("kpi-strip"),
        experienceList: document.getElementById("experience-list"),
        projectsList: document.getElementById("projects-list"),
        skillFilters: document.getElementById("skill-filters"),
        skillsList: document.getElementById("skills-list"),
        educationList: document.getElementById("education-list"),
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
    const copyButtons = document.querySelectorAll(".copy-btn");

    /* =========================================================
       HELPER: CREATE ELEMENT WITH TEXT/CLASS
       ========================================================= */
    function createEl(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined && text !== null) node.textContent = text;
        return node;
    }

    /* =========================================================
       RENDER FUNCTIONS
       ========================================================= */
    function renderKpis(kpis) {
        if (!elements.kpiStrip) return;
        elements.kpiStrip.replaceChildren();
        kpis.forEach((item) => {
            const card = createEl("div", "kpi-card");
            card.appendChild(createEl("div", "kpi-value", item.value));
            card.appendChild(createEl("div", "kpi-label", item.label));
            elements.kpiStrip.appendChild(card);
        });
    }

    function renderLanguages(languages) {
        if (!elements.languagesList) return;
        elements.languagesList.replaceChildren();
        languages.forEach((langItem) => {
            const li = createEl("li", "language-item");
            const left = createEl("span", "language-left");
            left.appendChild(createEl("span", "language-code", langItem.code));
            left.appendChild(createEl("span", "language-name", langItem.name));
            li.appendChild(left);
            li.appendChild(createEl("span", "language-level", langItem.level));
            elements.languagesList.appendChild(li);
        });
    }

    function renderCompetencies(items) {
        if (!elements.competenciesList) return;
        elements.competenciesList.replaceChildren();
        items.forEach((label) => {
            elements.competenciesList.appendChild(createEl("span", "competency-pill", label));
        });
    }

    function renderExperiences(experiences) {
        if (!elements.experienceList) return;
        elements.experienceList.replaceChildren();
        experiences.forEach((exp) => {
            const article = createEl("article", "exp-card");

            const top = createEl("div", "exp-top");
            const left = createEl("div");
            left.appendChild(createEl("h3", "exp-role", exp.role));
            left.appendChild(createEl("div", "exp-company-line", `${exp.company} · ${exp.location}`));

            const right = createEl("div", "exp-meta-right");
            right.appendChild(createEl("span", "exp-period", exp.period));
            if (exp.badge) {
                right.appendChild(createEl("span", "exp-badge", exp.badge));
            }

            top.appendChild(left);
            top.appendChild(right);
            article.appendChild(top);

            const ul = createEl("ul", "exp-bullets");
            exp.bullets.forEach((bullet) => {
                ul.appendChild(createEl("li", null, bullet));
            });
            article.appendChild(ul);

            elements.experienceList.appendChild(article);
        });
    }

    function renderProjects(projects) {
        if (!elements.projectsList) return;
        elements.projectsList.replaceChildren();
        projects.forEach((proj) => {
            const card = createEl("article", "project-card");

            const head = createEl("div", "project-head");
            head.appendChild(createEl("span", "project-tag", proj.tag));
            head.appendChild(createEl("span", "project-year", proj.year));

            card.appendChild(head);
            card.appendChild(createEl("h3", "project-title", proj.title));
            card.appendChild(createEl("p", "project-desc", proj.description));
            card.appendChild(createEl("div", "project-metric", proj.metric));

            elements.projectsList.appendChild(card);
        });
    }

    function renderSkillFilters(filters) {
        if (!elements.skillFilters) return;
        elements.skillFilters.replaceChildren();
        filters.forEach((filter) => {
            const btn = createEl("button", "filter-pill", filter.label);
            btn.type = "button";
            btn.setAttribute("role", "tab");
            btn.dataset.filter = filter.id;
            const isSelected = filter.id === activeSkillFilter;
            btn.classList.toggle("active", isSelected);
            btn.setAttribute("aria-selected", String(isSelected));
            btn.addEventListener("click", () => {
                activeSkillFilter = filter.id;
                applySkillFilter();
            });
            elements.skillFilters.appendChild(btn);
        });
    }

    function renderSkills(skills) {
        if (!elements.skillsList) return;
        elements.skillsList.replaceChildren();
        const skillsVisible =
            elements.skillsList.closest(".content-section")?.classList.contains("is-visible") ||
            window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        skills.forEach((skill) => {
            const item = createEl("div", "skill-item");
            item.dataset.category = skill.category;
            item.style.setProperty("--target-level", `${skill.level}%`);
            if (skillsVisible) {
                item.classList.add("bar-animated");
            }

            const metaRow = createEl("div", "skill-meta-row");
            metaRow.appendChild(createEl("span", "skill-name", skill.name));
            metaRow.appendChild(createEl("span", "skill-percent", `${skill.level}%`));

            const sub = createEl("div", "skill-sub", skill.meta);

            const track = createEl("div", "skill-track");
            track.setAttribute("role", "progressbar");
            track.setAttribute("aria-valuenow", String(skill.level));
            track.setAttribute("aria-valuemin", "0");
            track.setAttribute("aria-valuemax", "100");
            track.setAttribute("aria-label", skill.name);
            track.appendChild(createEl("div", "skill-fill"));

            item.appendChild(metaRow);
            item.appendChild(sub);
            item.appendChild(track);
            elements.skillsList.appendChild(item);
        });

        applySkillFilter();
    }

    function applySkillFilter() {
        const filterButtons = elements.skillFilters?.querySelectorAll(".filter-pill") || [];
        filterButtons.forEach((btn) => {
            const active = btn.dataset.filter === activeSkillFilter;
            btn.classList.toggle("active", active);
            btn.setAttribute("aria-selected", String(active));
        });

        const skillItems = elements.skillsList?.querySelectorAll(".skill-item") || [];
        skillItems.forEach((item) => {
            const match = activeSkillFilter === "all" || item.dataset.category === activeSkillFilter;
            item.hidden = !match;
            if (match) {
                requestAnimationFrame(() => item.classList.add("bar-animated"));
            }
        });
    }

    function renderEducation(education) {
        if (!elements.educationList) return;
        elements.educationList.replaceChildren();
        education.forEach((edu) => {
            const card = createEl("article", "edu-card");
            card.appendChild(createEl("span", "edu-period", edu.period));
            card.appendChild(createEl("h3", "edu-institution", edu.institution));
            card.appendChild(createEl("div", "edu-degree", edu.degree));
            card.appendChild(createEl("p", "edu-detail", edu.detail));
            elements.educationList.appendChild(card);
        });
    }

    /* =========================================================
       LANGUAGE & DIRECTION SWITCHING (RU / EN / AR + RTL)
       ========================================================= */
    function setLanguage(lang) {
        if (!SUPPORTED_LANGS.includes(lang) || !TRANSLATIONS[lang]) {
            return;
        }

        currentLang = lang;
        const data = TRANSLATIONS[lang];

        document.documentElement.lang = lang;
        document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

        document.title = data.meta.title;
        if (elements.metaDescription) {
            elements.metaDescription.setAttribute("content", data.meta.description);
        }

        elements.brandMonogram.textContent = data.hero.monogram;
        elements.brandName.textContent = data.hero.name;
        elements.availabilityText.textContent = data.hero.availability;
        elements.candidateName.textContent = data.hero.name;
        elements.candidateRole.textContent = data.hero.jobTitle;
        elements.candidateLocation.textContent = data.hero.location;
        if (elements.candidatePhoto) {
            elements.candidatePhoto.alt = data.hero.name;
        }
        if (elements.avatarFallback) {
            elements.avatarFallback.textContent = data.hero.monogram;
        }

        elements.profileSummary.textContent = data.profileText;
        elements.headingProfile.textContent = data.sections.profile;
        elements.headingContact.textContent = data.sections.contact;
        elements.headingLanguages.textContent = data.sections.languages;
        elements.headingCompetencies.textContent = data.sections.competencies;
        elements.headingExperience.textContent = data.sections.experience;
        elements.headingProjects.textContent = data.sections.projects;
        elements.headingSkills.textContent = data.sections.skills;
        elements.headingEducation.textContent = data.sections.education;

        elements.labelEmail.textContent = data.actions.emailLabel;
        elements.valueEmail.textContent = data.contact.email;
        elements.contactEmailLink.href = `mailto:${data.contact.email}`;
        elements.labelPhone.textContent = data.actions.phoneLabel;
        elements.valuePhone.textContent = data.contact.phone;
        elements.contactPhoneLink.href = `tel:${data.contact.phone.replace(/\s+/g, "")}`;
        elements.labelPortfolio.textContent = data.actions.portfolioLabel;
        elements.valuePortfolio.textContent = data.contact.portfolio;

        elements.pdfBtnLabel.textContent = data.actions.downloadPdf;
        elements.pdfBtnMobileLabel.textContent = data.actions.downloadPdf;
        elements.pdfExportBtn.setAttribute("aria-label", data.actions.printAria);
        elements.pdfExportMobileBtn.setAttribute("aria-label", data.actions.printAria);
        elements.backToTop.setAttribute("aria-label", data.actions.backToTop);

        const isMenuOpen = elements.mobileMenuBtn.getAttribute("aria-expanded") === "true";
        elements.mobileMenuBtn.setAttribute(
            "aria-label",
            isMenuOpen ? data.nav.menuClose : data.nav.menuOpen
        );

        copyButtons.forEach((btn) => {
            const target = btn.dataset.copyTarget === "email"
                ? data.actions.emailLabel
                : data.actions.phoneLabel;
            btn.setAttribute("aria-label", `${data.actions.copy}: ${target}`);
        });

        navLinks.forEach((link) => {
            const key = link.dataset.nav;
            if (data.nav[key]) {
                link.textContent = data.nav[key];
            }
        });

        langButtons.forEach((btn) => {
            const isActive = btn.dataset.lang === lang;
            btn.classList.toggle("active", isActive);
            btn.setAttribute("aria-pressed", String(isActive));
        });

        renderKpis(data.kpis);
        renderLanguages(data.languages);
        renderCompetencies(data.competencies);
        renderExperiences(data.experiences);
        renderProjects(data.projects);
        renderSkillFilters(data.skillFilters);
        renderSkills(data.skills);
        renderEducation(data.education);

        elements.footerNote.textContent = data.footerNote;

        try {
            localStorage.setItem(STORAGE_KEY, lang);
        } catch {
            // Storage may be unavailable in restricted browser contexts.
        }
    }

    langButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            setLanguage(btn.dataset.lang);
        });
    });

    /* =========================================================
       MOBILE DRAWER MENU
       ========================================================= */
    function toggleMobileDrawer(forceOpen) {
        const isOpen = elements.mobileMenuBtn.getAttribute("aria-expanded") === "true";
        const nextOpen = typeof forceOpen === "boolean" ? forceOpen : !isOpen;
        elements.mobileMenuBtn.setAttribute("aria-expanded", String(nextOpen));
        elements.mobileDrawer.hidden = !nextOpen;

        const navStrings = TRANSLATIONS[currentLang]?.nav;
        if (navStrings) {
            elements.mobileMenuBtn.setAttribute(
                "aria-label",
                nextOpen ? navStrings.menuClose : navStrings.menuOpen
            );
        }
    }

    elements.mobileMenuBtn?.addEventListener("click", () => toggleMobileDrawer());

    document.querySelectorAll(".mobile-nav-link").forEach((link) => {
        link.addEventListener("click", () => toggleMobileDrawer(false));
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            toggleMobileDrawer(false);
        }
    });

    /* =========================================================
       COPY TO CLIPBOARD + TOAST
       ========================================================= */
    function showToast(message) {
        if (!elements.toast) return;
        elements.toast.textContent = message;
        elements.toast.hidden = false;
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            elements.toast.hidden = true;
        }, 2200);
    }

    copyButtons.forEach((btn) => {
        btn.addEventListener("click", async () => {
            const targetKey = btn.dataset.copyTarget;
            const value = targetKey === "email"
                ? elements.valueEmail?.textContent
                : elements.valuePhone?.textContent;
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
       SCROLL REVEAL & ACTIVE NAVIGATION
       ========================================================= */
    function revealAllImmediately() {
        document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
        document.querySelectorAll(".skill-item").forEach((el) => el.classList.add("bar-animated"));
    }

    function initObservers() {
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const revealNodes = document.querySelectorAll(".reveal");

        if (reducedMotion || !("IntersectionObserver" in window)) {
            revealAllImmediately();
        } else {
            const revealObserver = new IntersectionObserver(
                (entries, obs) => {
                    entries.forEach((entry) => {
                        if (!entry.isIntersecting) return;
                        entry.target.classList.add("is-visible");
                        if (entry.target.id === "skills") {
                            entry.target.querySelectorAll(".skill-item").forEach((item) => {
                                item.classList.add("bar-animated");
                            });
                        }
                        obs.unobserve(entry.target);
                    });
                },
                { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
            );

            revealNodes.forEach((node) => revealObserver.observe(node));
        }

        const trackedSections = ["profile", "experience", "projects", "skills", "education"]
            .map((id) => document.getElementById(id))
            .filter(Boolean);

        if ("IntersectionObserver" in window && trackedSections.length) {
            const navObserver = new IntersectionObserver(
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
            trackedSections.forEach((sec) => navObserver.observe(sec));
        }
    }

    /* =========================================================
       BACK TO TOP & PHOTO FALLBACK
       ========================================================= */
    window.addEventListener(
        "scroll",
        () => {
            if (!elements.backToTop) return;
            elements.backToTop.hidden = window.scrollY < 320;
        },
        { passive: true }
    );

    elements.backToTop?.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    if (elements.candidatePhoto && elements.avatarFallback) {
        elements.candidatePhoto.addEventListener("error", () => {
            elements.candidatePhoto.hidden = true;
            elements.avatarFallback.hidden = false;
        });
    }

    /* =========================================================
       PDF EXPORT (WINDOW.PRINT)
       ========================================================= */
    function handlePrint() {
        toggleMobileDrawer(false);
        revealAllImmediately();
        window.print();
    }

    elements.pdfExportBtn?.addEventListener("click", handlePrint);
    elements.pdfExportMobileBtn?.addEventListener("click", handlePrint);
    window.addEventListener("beforeprint", revealAllImmediately);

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
