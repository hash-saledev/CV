document.addEventListener("DOMContentLoaded", () => {
    const TRANSLATIONS = window.WORD_RESUME_TRANSLATIONS || {};
    const SUPPORTED_LANGS = ["ru", "en", "ar"];
    const STORAGE_KEY = "julian-word-resume-lang";

    let currentLang = "en";
    let zoomPercent = 100;
    let viewMode = "print";
    let showGuides = true;
    let toastTimer = null;

    const el = {
        metaTitle: document.getElementById("meta-title"),
        metaDescription: document.getElementById("meta-description"),
        wordFileName: document.getElementById("word-file-name"),
        wordSavedBadge: document.getElementById("word-saved-badge"),
        ribbonViewLabel: document.getElementById("ribbon-view-label"),
        viewPrintBtn: document.getElementById("view-print-btn"),
        viewReadingBtn: document.getElementById("view-reading-btn"),
        mobileViewPrintBtn: document.getElementById("mobile-view-print-btn"),
        mobileViewReadingBtn: document.getElementById("mobile-view-reading-btn"),
        marginGuidesBtn: document.getElementById("margin-guides-btn"),
        marginGuidesLabel: document.getElementById("margin-guides-label"),
        ribbonZoomLabel: document.getElementById("ribbon-zoom-label"),
        zoomOutBtn: document.getElementById("zoom-out-btn"),
        zoomInBtn: document.getElementById("zoom-in-btn"),
        zoomReadout: document.getElementById("zoom-readout"),
        statusZoom: document.getElementById("status-zoom"),
        statusPage: document.getElementById("status-page"),
        statusWords: document.getElementById("status-words"),
        statusLang: document.getElementById("status-lang"),
        wordPage: document.getElementById("word-page"),
        docName: document.getElementById("doc-name"),
        docRole: document.getElementById("doc-role"),
        docLocation: document.getElementById("doc-location"),
        candidatePhoto: document.getElementById("candidate-photo"),
        avatarFallback: document.getElementById("avatar-fallback"),
        valueEmail: document.getElementById("value-email"),
        contactEmailLink: document.getElementById("contact-email-link"),
        valuePhone: document.getElementById("value-phone"),
        contactPhoneLink: document.getElementById("contact-phone-link"),
        valueWebsite: document.getElementById("value-website"),
        valueLinkedin: document.getElementById("value-linkedin"),
        headingSummary: document.getElementById("heading-summary"),
        summaryText: document.getElementById("summary-text"),
        highlightsRow: document.getElementById("highlights-row"),
        headingExperience: document.getElementById("heading-experience"),
        experienceList: document.getElementById("experience-list"),
        headingSkillsTable: document.getElementById("heading-skills-table"),
        thDomain: document.getElementById("th-domain"),
        thCapabilities: document.getElementById("th-capabilities"),
        thProficiency: document.getElementById("th-proficiency"),
        skillsTableBody: document.getElementById("skills-table-body"),
        headingInitiatives: document.getElementById("heading-initiatives"),
        initiativesList: document.getElementById("initiatives-list"),
        headingEducation: document.getElementById("heading-education"),
        educationList: document.getElementById("education-list"),
        headingLanguages: document.getElementById("heading-languages"),
        languagesList: document.getElementById("languages-list"),
        footerNote: document.getElementById("footer-note"),
        pdfExportBtn: document.getElementById("pdf-export-btn"),
        pdfBtnLabel: document.getElementById("pdf-btn-label"),
        pdfExportMobileBtn: document.getElementById("pdf-export-mobile-btn"),
        pdfBtnMobileLabel: document.getElementById("pdf-btn-mobile-label"),
        mobileMenuBtn: document.getElementById("mobile-menu-btn"),
        mobileDrawer: document.getElementById("mobile-drawer"),
        toast: document.getElementById("toast")
    };

    const langButtons = document.querySelectorAll(".lang-btn");
    const copyButtons = document.querySelectorAll(".inline-copy-btn");

    function createNode(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined && text !== null) node.textContent = text;
        return node;
    }

    function renderHighlights(items) {
        el.highlightsRow.replaceChildren();
        items.forEach((h) => {
            const cell = createNode("div", "highlight-cell");
            cell.appendChild(createNode("div", "highlight-val", h.value));
            cell.appendChild(createNode("div", "highlight-lbl", h.label));
            el.highlightsRow.appendChild(cell);
        });
    }

    function renderExperience(experiences) {
        el.experienceList.replaceChildren();
        experiences.forEach((exp) => {
            const entry = createNode("article", "doc-exp-entry");
            const header = createNode("div", "doc-exp-header");
            const left = createNode("div");
            left.appendChild(createNode("h3", "doc-exp-role", exp.role));
            left.appendChild(createNode("div", "doc-exp-org", `${exp.company} — ${exp.location}`));

            header.appendChild(left);
            header.appendChild(createNode("span", "doc-exp-period", exp.period));
            entry.appendChild(header);

            const ul = createNode("ul", "doc-exp-bullets");
            exp.bullets.forEach((b) => ul.appendChild(createNode("li", null, b)));
            entry.appendChild(ul);
            el.experienceList.appendChild(entry);
        });
    }

    function renderSkillsTable(rows) {
        el.skillsTableBody.replaceChildren();
        rows.forEach((row) => {
            const tr = createNode("tr");
            tr.appendChild(createNode("td", null, row.domain));
            tr.appendChild(createNode("td", null, row.capabilities));
            tr.appendChild(createNode("td", null, row.proficiency));
            el.skillsTableBody.appendChild(tr);
        });
    }

    function renderInitiatives(initiatives) {
        el.initiativesList.replaceChildren();
        initiatives.forEach((item) => {
            const box = createNode("article", "initiative-box");
            const top = createNode("div", "initiative-top");
            top.appendChild(createNode("span", "initiative-year", item.year));
            top.appendChild(createNode("span", "initiative-impact", item.impact));
            box.appendChild(top);
            box.appendChild(createNode("h3", "initiative-title", item.title));
            box.appendChild(createNode("p", "initiative-desc", item.description));
            el.initiativesList.appendChild(box);
        });
    }

    function renderEducation(education) {
        el.educationList.replaceChildren();
        education.forEach((edu) => {
            const item = createNode("div", "doc-edu-item");
            const top = createNode("div", "doc-edu-top");
            top.appendChild(createNode("span", "doc-edu-title", edu.title));
            top.appendChild(createNode("span", "doc-edu-period", edu.period));
            item.appendChild(top);
            item.appendChild(createNode("span", "doc-edu-inst", edu.institution));
            el.educationList.appendChild(item);
        });
    }

    function renderLanguages(languages) {
        el.languagesList.replaceChildren();
        languages.forEach((langItem) => {
            const li = createNode("li", "doc-lang-row");
            li.appendChild(createNode("span", "doc-lang-name", langItem.name));
            li.appendChild(createNode("span", "doc-lang-level", langItem.level));
            el.languagesList.appendChild(li);
        });
    }

    function updateWordCount(suffix) {
        const text = (el.wordPage?.innerText || "").trim();
        const count = text ? text.split(/\s+/).length : 0;
        el.statusWords.textContent = `${count} ${suffix}`;
    }

    /* =========================================================
       LANGUAGE & RTL SWITCHING
       ========================================================= */
    function setLanguage(lang) {
        if (!SUPPORTED_LANGS.includes(lang) || !TRANSLATIONS[lang]) return;

        currentLang = lang;
        const data = TRANSLATIONS[lang];

        document.documentElement.lang = lang;
        document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

        document.title = data.meta.title;
        el.metaDescription?.setAttribute("content", data.meta.description);

        el.wordFileName.textContent = data.wordUi.fileName;
        el.wordSavedBadge.textContent = data.wordUi.savedBadge;
        el.ribbonViewLabel.textContent = data.wordUi.viewLabel;
        el.viewPrintBtn.textContent = data.wordUi.viewPrint;
        el.viewReadingBtn.textContent = data.wordUi.viewReading;
        el.mobileViewPrintBtn.textContent = data.wordUi.viewPrint;
        el.mobileViewReadingBtn.textContent = data.wordUi.viewReading;
        el.marginGuidesLabel.textContent = data.wordUi.marksLabel;
        el.ribbonZoomLabel.textContent = data.wordUi.zoomLabel;
        el.pdfBtnLabel.textContent = data.wordUi.downloadPdf;
        el.pdfBtnMobileLabel.textContent = data.wordUi.downloadPdf;
        el.pdfExportBtn.setAttribute("aria-label", data.wordUi.printAria);
        el.pdfExportMobileBtn.setAttribute("aria-label", data.wordUi.printAria);

        const menuOpen = el.mobileMenuBtn.getAttribute("aria-expanded") === "true";
        el.mobileMenuBtn.setAttribute(
            "aria-label",
            menuOpen ? data.wordUi.menuClose : data.wordUi.menuOpen
        );

        el.docName.textContent = data.header.name;
        el.docRole.textContent = data.header.role;
        el.docLocation.textContent = data.header.location;
        if (el.candidatePhoto) el.candidatePhoto.alt = data.header.name;

        el.valueEmail.textContent = data.contact.email;
        el.contactEmailLink.href = `mailto:${data.contact.email}`;
        el.valuePhone.textContent = data.contact.phone;
        el.contactPhoneLink.href = `tel:${data.contact.phone.replace(/\s+/g, "")}`;
        el.valueWebsite.textContent = data.contact.website;
        el.valueLinkedin.textContent = data.contact.linkedin;

        copyButtons.forEach((btn) => {
            const label = btn.dataset.copyTarget === "email"
                ? data.header.emailLabel
                : data.header.phoneLabel;
            btn.setAttribute("aria-label", `${data.wordUi.copy}: ${label}`);
        });

        el.headingSummary.textContent = data.sections.summary;
        el.summaryText.textContent = data.summaryText;
        el.headingExperience.textContent = data.sections.experience;
        el.headingSkillsTable.textContent = data.sections.skillsTable;
        el.thDomain.textContent = data.skillsTableHeaders.domain;
        el.thCapabilities.textContent = data.skillsTableHeaders.capabilities;
        el.thProficiency.textContent = data.skillsTableHeaders.proficiency;
        el.headingInitiatives.textContent = data.sections.initiatives;
        el.headingEducation.textContent = data.sections.education;
        el.headingLanguages.textContent = data.sections.languages;
        el.footerNote.textContent = data.footerNote;

        el.statusPage.textContent = data.wordUi.pageStatus;
        el.statusLang.textContent = data.wordUi.langStatus;

        langButtons.forEach((btn) => {
            const active = btn.dataset.lang === lang;
            btn.classList.toggle("active", active);
            btn.setAttribute("aria-pressed", String(active));
        });

        renderHighlights(data.highlights);
        renderExperience(data.experiences);
        renderSkillsTable(data.skillsRows);
        renderInitiatives(data.initiatives);
        renderEducation(data.education);
        renderLanguages(data.languages);
        updateWordCount(data.wordUi.wordsSuffix);

        try {
            localStorage.setItem(STORAGE_KEY, lang);
        } catch {
            // Ignore storage errors.
        }
    }

    langButtons.forEach((btn) => {
        btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
    });

    /* =========================================================
       WORD TOOLBAR INTERACTIONS (VIEW, GUIDES, ZOOM)
       ========================================================= */
    function setViewMode(mode) {
        viewMode = mode;
        const isReading = mode === "reading";
        el.wordPage.classList.toggle("reading-mode", isReading);

        [el.viewPrintBtn, el.mobileViewPrintBtn].forEach((b) => {
            b?.classList.toggle("active", !isReading);
            b?.setAttribute("aria-pressed", String(!isReading));
        });
        [el.viewReadingBtn, el.mobileViewReadingBtn].forEach((b) => {
            b?.classList.toggle("active", isReading);
            b?.setAttribute("aria-pressed", String(isReading));
        });
    }

    el.viewPrintBtn?.addEventListener("click", () => setViewMode("print"));
    el.viewReadingBtn?.addEventListener("click", () => setViewMode("reading"));
    el.mobileViewPrintBtn?.addEventListener("click", () => {
        setViewMode("print");
        toggleMobileDrawer(false);
    });
    el.mobileViewReadingBtn?.addEventListener("click", () => {
        setViewMode("reading");
        toggleMobileDrawer(false);
    });

    el.marginGuidesBtn?.addEventListener("click", () => {
        showGuides = !showGuides;
        el.wordPage.classList.toggle("show-guides", showGuides);
        el.marginGuidesBtn.classList.toggle("active", showGuides);
        el.marginGuidesBtn.setAttribute("aria-pressed", String(showGuides));
    });

    function applyZoom(nextZoom) {
        zoomPercent = Math.min(120, Math.max(85, nextZoom));
        document.documentElement.style.setProperty("--doc-zoom", String(zoomPercent / 100));
        el.zoomReadout.textContent = `${zoomPercent}%`;
        el.statusZoom.textContent = `${zoomPercent}%`;
    }

    el.zoomOutBtn?.addEventListener("click", () => applyZoom(zoomPercent - 5));
    el.zoomInBtn?.addEventListener("click", () => applyZoom(zoomPercent + 5));

    /* =========================================================
       MOBILE DRAWER
       ========================================================= */
    function toggleMobileDrawer(forceOpen) {
        const open = el.mobileMenuBtn.getAttribute("aria-expanded") === "true";
        const next = typeof forceOpen === "boolean" ? forceOpen : !open;
        el.mobileMenuBtn.setAttribute("aria-expanded", String(next));
        el.mobileDrawer.hidden = !next;

        const ui = TRANSLATIONS[currentLang]?.wordUi;
        if (ui) {
            el.mobileMenuBtn.setAttribute("aria-label", next ? ui.menuClose : ui.menuOpen);
        }
    }

    el.mobileMenuBtn?.addEventListener("click", () => toggleMobileDrawer());
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") toggleMobileDrawer(false);
    });

    /* =========================================================
       COPY TO CLIPBOARD
       ========================================================= */
    function showToast(msg) {
        if (!el.toast) return;
        el.toast.textContent = msg;
        el.toast.hidden = false;
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            el.toast.hidden = true;
        }, 2200);
    }

    copyButtons.forEach((btn) => {
        btn.addEventListener("click", async () => {
            const val = btn.dataset.copyTarget === "email"
                ? el.valueEmail?.textContent
                : el.valuePhone?.textContent;
            if (!val) return;
            try {
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    await navigator.clipboard.writeText(val);
                } else {
                    const tmp = document.createElement("textarea");
                    tmp.value = val;
                    tmp.setAttribute("readonly", "");
                    tmp.style.position = "fixed";
                    tmp.style.opacity = "0";
                    document.body.appendChild(tmp);
                    tmp.select();
                    document.execCommand("copy");
                    document.body.removeChild(tmp);
                }
                const copied = TRANSLATIONS[currentLang]?.wordUi?.copied || "Copied";
                showToast(`${copied}: ${val}`);
            } catch {
                showToast(val);
            }
        });
    });

    /* =========================================================
       REVEAL OBSERVER, PHOTO FALLBACK & PRINT EXPORT
       ========================================================= */
    function revealAll() {
        document.querySelectorAll(".reveal").forEach((n) => n.classList.add("is-visible"));
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
        revealAll();
    } else {
        const obs = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                });
            },
            { threshold: 0.06 }
        );
        document.querySelectorAll(".reveal").forEach((n) => obs.observe(n));
    }

    if (el.candidatePhoto && el.avatarFallback) {
        el.candidatePhoto.addEventListener("error", () => {
            el.candidatePhoto.hidden = true;
            el.avatarFallback.hidden = false;
        });
    }

    function handlePrint() {
        toggleMobileDrawer(false);
        revealAll();
        window.print();
    }

    el.pdfExportBtn?.addEventListener("click", handlePrint);
    el.pdfExportMobileBtn?.addEventListener("click", handlePrint);
    window.addEventListener("beforeprint", revealAll);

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
});
