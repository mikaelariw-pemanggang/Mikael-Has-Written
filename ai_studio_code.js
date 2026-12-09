(function () {
  "use strict";

  /* ==================== CV DATA ==================== */
  const cvData = {
    personal: {
      fullName: "Mikael Ari Wibisono",
      birth: "Waingapu, 2 March 1994",
      gender: "Male",
      address: "Jl. Wulung No. 370/B, Condong Catur, Depok, Yogyakarta, Indonesia",
      telephone: "+62 274 558325 / +62 877 398 94605",
      email: "mikaelariw@gmail.com",
      motto: "My friends and family are my strength, and I strive to be theirs.",
      profileSubsections: [
        {
          id: "overview",
          title: "Overview & Background",
          paragraphs: [
            "A highly motivated and adaptable language professional with an academic background in English Literature and ongoing postgraduate studies in English Language Education at Sanata Dharma University. Possessing experience in professional translation, English language teaching, journalism, and institutional communication, I have developed strong competencies in linguistic analysis, cross-cultural communication, information management, and professional writing."
          ]
        },
        {
          id: "translation-focus",
          title: "Translation Expertise",
          paragraphs: [
            "My translation expertise encompasses English–Indonesian and Indonesian–English translation, with particular interest and experience in legal, academic, institutional, and general business documents. I am committed to delivering translations that maintain semantic accuracy, terminological consistency, contextual appropriateness, and stylistic clarity while preserving the intended meaning and communicative purpose of the source text.",
            "Through my professional engagement as an Associate Translator and freelance translator, I have strengthened my ability to work with specialized terminology, interpret complex textual structures, conduct contextual and terminological research, and produce translations that comply with professional communication standards. I also value confidentiality, accuracy, attention to detail, and adherence to deadlines as essential principles of professional translation."
          ]
        },
        {
          id: "interpersonal",
          title: "Education & Editorial Strengths",
          paragraphs: [
            "In addition to my translation background, my experience in education and journalism has equipped me with strong interpersonal, analytical, editorial, and communication skills. I am enthusiastic about collaborating with multidisciplinary teams, developing professional relationships, and continuously expanding my expertise in language services and intercultural communication."
          ]
        }
      ]
    },

    education: {
      higherEducation: [
        {
          period: "2025–Present",
          institution: "Sanata Dharma University, Yogyakarta",
          program: "Master's Program in English Language Education",
          details: "Ongoing postgraduate studies advancing pedagogical design, linguistic research, and English language instruction."
        },
        {
          period: "2012–2016",
          institution: "Sanata Dharma University, Yogyakarta",
          program: "Bachelor's Degree in English Literature — Faculty of Letters",
          details: "GPA: 3.01. Developed strong foundations in literary analysis, English linguistics, academic writing, and cross-cultural studies."
        }
      ],
      schooling: [
        {
          period: "2009–2012",
          institution: "Pangudi Luhur Senior High School, Yogyakarta",
          program: "Social Sciences Program"
        },
        {
          period: "2007–2008",
          institution: "Maria Goretti Junior High School, Semarang",
          program: "Junior High Education"
        },
        {
          period: "2006–2007",
          institution: "Rajawali Junior High School, Makassar",
          program: "Junior High Education"
        },
        {
          period: "2004–2006",
          institution: "Hati Kudus Elementary School, Makassar",
          program: "Elementary Education"
        },
        {
          period: "2000–2004",
          institution: "Melania Elementary School, Jakarta",
          program: "Elementary Education"
        }
      ]
    },

    expertise: [
      {
        id: "makarim",
        period: "2026–Present",
        role: "Associate Translator",
        organization: "Makarim & Taira | Counsellors at Law",
        bullets: [
          "Perform English–Indonesian and Indonesian–English translation assignments involving legal and professional documentation.",
          "Assist in translating legal instruments, corporate documents, and other materials requiring precision in legal terminology and contextual interpretation.",
          "Conduct terminological research and cross-reference relevant legal provisions to ensure consistency and accuracy in translated documents.",
          "Maintain the integrity of the source text while adapting linguistic structures to meet the conventions of the target language and Indonesian legal communication.",
          "Apply meticulous proofreading and editing practices to improve grammatical accuracy, readability, and terminological consistency.",
          "Handle confidential legal and corporate information with professionalism and discretion.",
          "Coordinate translation assignments while maintaining attention to deadlines, document requirements, and professional standards."
        ]
      },
      {
        id: "cu-kalimantan",
        period: "2018–Present",
        role: "Freelance Translator",
        organization: "Credit Union Kalimantan",
        bullets: [
          "Provide freelance translation services for institutional and organizational communication materials.",
          "Translate documents between English and Indonesian while maintaining the original message, tone, and intended meaning.",
          "Review and refine translated materials to improve linguistic accuracy, clarity, and consistency.",
          "Conduct contextual research to identify appropriate terminology and expressions for organizational and professional communication."
        ]
      },
      {
        id: "farming-teacher",
        period: "2017–2026",
        role: "English Language Teacher for Farming Communities",
        organization: "Gunung Kidul, Yogyakarta",
        bullets: [
          "Deliver English language instruction to members of farming communities, adapting teaching materials to learners' practical needs and educational backgrounds.",
          "Develop accessible learning activities to facilitate communicative competence and functional English proficiency.",
          "Apply learner-centered teaching approaches to encourage participation, confidence, and practical language application.",
          "Facilitate intercultural communication and support community-based educational development."
        ]
      },
      {
        id: "private-tutor",
        period: "2013–Present",
        role: "Private English Tutor",
        organization: "Independent Practice",
        bullets: [
          "Provide individualized English language instruction tailored to learners' proficiency levels, academic objectives, and learning needs.",
          "Develop instructional materials focusing on English grammar, vocabulary, reading comprehension, writing, and communication skills.",
          "Assess learners' progress and implement appropriate instructional strategies to strengthen language proficiency.",
          "Support learners in developing confidence and independence in English language learning."
        ]
      },
      {
        id: "natas-media",
        period: "2012–2014",
        role: "Reporter",
        organization: "Natas Media Group",
        bullets: [
          "Conduct information gathering, interviews, and preliminary research for journalistic publications.",
          "Prepare, organize, and develop written reports while ensuring clarity, accuracy, and relevance.",
          "Apply editorial judgment and critical information assessment when processing information from various sources.",
          "Strengthen professional writing, interviewing, and communication competencies."
        ]
      },
      {
        id: "majalah-pelita",
        period: "2009–2011",
        role: "Reporter",
        organization: "Majalah Pelita",
        bullets: [
          "Gather information and develop written materials for publication.",
          "Conduct interviews and organize information into coherent and reader-oriented reports.",
          "Develop foundational competencies in research, information verification, written communication, and editorial practices."
        ]
      }
    ],

    translationSpecialties: [
      {
        id: "bilingual",
        number: "01",
        title: "Bilingual Translation (English–Indonesian / Indonesian–English)",
        bullets: [
          "Translation of professional, institutional, academic, and general documents.",
          "Accurate transfer of meaning, tone, register, and communicative intent between source and target languages.",
          "Adaptation of linguistic expressions to accommodate cultural and contextual differences.",
          "Consistent application of appropriate grammatical structures and professional writing conventions."
        ]
      },
      {
        id: "legal-corporate",
        number: "02",
        title: "Legal and Corporate Translation",
        bullets: [
          "Translation and interpretation of legal and corporate documentation.",
          "Familiarity with legal terminology, statutory provisions, and formal legal language.",
          "Terminological research and cross-referencing of relevant legal references.",
          "Attention to precision, consistency, confidentiality, and the preservation of legal meaning.",
          "Linguistic refinement of formal documents to ensure clarity and compliance with target-language conventions."
        ]
      },
      {
        id: "academic-scientific",
        number: "03",
        title: "Academic and Scientific Translation",
        bullets: [
          "Translation of academic manuscripts, research-related documents, scholarly materials, and educational publications.",
          "Familiarity with academic discourse, research terminology, and formal scholarly writing conventions.",
          "Preservation of conceptual accuracy, theoretical terminology, and discipline-specific meanings.",
          "Academic proofreading, language editing, and refinement of translated scholarly texts."
        ]
      },
      {
        id: "qa-editing",
        number: "04",
        title: "Translation Quality Assurance and Editing",
        bullets: [
          "Bilingual proofreading and comparative review of source and target texts.",
          "Identification and correction of grammatical, lexical, syntactic, and semantic inconsistencies.",
          "Terminology management and consistency checking throughout translated documents.",
          "Assessment of contextual accuracy, readability, coherence, and stylistic appropriateness.",
          "Attention to detail and commitment to delivering polished translation outputs."
        ]
      },
      {
        id: "linguistic-research",
        number: "05",
        title: "Linguistic and Contextual Research",
        bullets: [
          "Conducting terminology searches and identifying appropriate linguistic equivalents.",
          "Analyzing contextual meaning, specialized vocabulary, and textual conventions.",
          "Evaluating source materials to minimize ambiguity and potential translation inaccuracies.",
          "Applying linguistic knowledge and critical thinking to address complex translation challenges."
        ]
      }
    ],

    coreExpertise: {
      competencies: [
        {
          id: "info-research",
          title: "Information Gathering and Research",
          description:
            "Demonstrates strong capabilities in collecting, organizing, evaluating, and synthesizing information from various sources. Experienced in conducting interviews, identifying relevant information, and performing contextual research to support accurate written communication and translation assignments."
        },
        {
          id: "comm-speaking",
          title: "Professional Communication and Public Speaking",
          description:
            "Possesses effective verbal and written communication skills, with the ability to communicate ideas, present information, participate in professional discussions, and address audiences across different contexts."
        },
        {
          id: "stakeholder",
          title: "Relationship and Stakeholder Management",
          description:
            "Capable of establishing and maintaining constructive professional relationships with colleagues, clients, students, and institutional stakeholders. Values collaboration, professional integrity, mutual respect, and effective interpersonal communication."
        },
        {
          id: "linguistic-writing",
          title: "Linguistic Analysis and Writing",
          description:
            "Demonstrates an understanding of English language structures, vocabulary, grammar, textual organization, and contextual meaning. Capable of producing, reviewing, and refining written materials for educational, academic, and professional purposes."
        },
        {
          id: "teaching-dev",
          title: "Teaching and Instructional Development",
          description:
            "Experienced in designing learning activities, delivering English language instruction, adapting teaching materials, and facilitating learner-centered educational experiences."
        },
        {
          id: "analytical",
          title: "Analytical and Problem-Solving Skills",
          description:
            "Able to identify linguistic and contextual challenges, evaluate alternative solutions, conduct relevant research, and make informed decisions when handling translation and communication tasks."
        }
      ],
      technicalSkills: [
        {
          name: "Microsoft Office",
          detail: "Proficient in Microsoft Word, Excel, and PowerPoint for document preparation, data organization, editing, and presentation development."
        },
        {
          name: "Operating Systems",
          detail: "Familiar with Microsoft Windows environments, including Windows 98, ME, 2000, XP, Vista, 7, 10, and 11."
        },
        {
          name: "Document Processing",
          detail: "Experienced in preparing, formatting, editing, and reviewing professional and academic documents."
        },
        {
          name: "Translation and Language Services",
          detail: "English–Indonesian translation, Indonesian–English translation, bilingual proofreading, terminology research, and linguistic editing."
        },
        {
          name: "Educational Technology",
          detail: "Application of digital tools and resources for English language teaching and learning."
        }
      ],
      attributes: [
        "Strong sense of professional responsibility and commitment.",
        "Excellent attention to detail and linguistic accuracy.",
        "Adaptability in multidisciplinary and multicultural working environments.",
        "Effective interpersonal and cross-cultural communication.",
        "Willingness to learn, develop, and embrace professional challenges.",
        "Ability to work independently and collaboratively.",
        "Commitment to confidentiality, professional ethics, and deadlines.",
        "Strong organizational and time-management skills."
      ],
      references: "Available upon request."
    }
  };

  /* ==================== BOOK CHAPTERS / SPREADS ==================== */
  const spreads = [
    { id: "toc", shortLabel: "Contents", title: "Table of Contents", pages: ["1", "2"] },
    { id: "profile", shortLabel: "1. Profile", title: "1. Personal Profile", pages: ["3", "4"] },
    { id: "education", shortLabel: "2. Education", title: "2. Education", pages: ["5", "6"] },
    { id: "expertise", shortLabel: "3. Expertise", title: "3. Professional Expertise", pages: ["7", "8"] },
    { id: "translations", shortLabel: "4. Translations", title: "4. Translations Specialties", pages: ["9", "10"] },
    { id: "core", shortLabel: "5. Core Area", title: "5. Core area of expertise", pages: ["11", "12"] }
  ];

  /* ==================== STATE ==================== */
  const state = {
    spreadIndex: 0,
    activeProfileTab: "overview",
    activeEducationView: "all",
    activeRoleId: cvData.expertise[0].id,
    activeSpecialtyId: cvData.translationSpecialties[0].id,
    activeCoreTab: "competencies",
    activeCompetencyId: cvData.coreExpertise.competencies[0].id
  };

  /* ==================== DOM ELEMENTS ==================== */
  const bookCoverView = document.getElementById("bookCoverView");
  const bookCoverEl = bookCoverView.querySelector(".book-cover");
  const openBookView = document.getElementById("openBookView");
  const bookToolbar = document.getElementById("bookToolbar");
  const toolbarChapter = document.getElementById("toolbarChapter");
  const bookSpread = document.getElementById("bookSpread");

  const leftPageContent = document.getElementById("leftPageContent");
  const rightPageContent = document.getElementById("rightPageContent");
  const leftPageLabel = document.getElementById("leftPageLabel");
  const rightPageLabel = document.getElementById("rightPageLabel");
  const leftPageNumber = document.getElementById("leftPageNumber");
  const rightPageNumber = document.getElementById("rightPageNumber");

  const btnOpenBook = document.getElementById("btnOpenBook");
  const btnCloseBook = document.getElementById("btnCloseBook");
  const btnToc = document.getElementById("btnToc");
  const btnPrevSpread = document.getElementById("btnPrevSpread");
  const btnNextSpread = document.getElementById("btnNextSpread");
  const chapterDots = document.getElementById("chapterDots");

  /* ==================== RENDER HELPERS ==================== */
  function openBook() {
    bookCoverEl.classList.add("is-opening");
    setTimeout(() => {
      bookCoverView.hidden = true;
      bookCoverEl.classList.remove("is-opening");
      openBookView.hidden = false;
      bookToolbar.hidden = false;
      state.spreadIndex = 0; // Start at Table of Contents (first page)
      renderSpread();
    }, 340);
  }

  function closeBook() {
    openBookView.hidden = true;
    bookToolbar.hidden = true;
    bookCoverView.hidden = false;
  }

  function goToSpread(index) {
    if (index < 0 || index >= spreads.length) return;
    bookSpread.classList.add("is-flipping");
    setTimeout(() => {
      state.spreadIndex = index;
      renderSpread();
      bookSpread.classList.remove("is-flipping");
    }, 180);
  }

  function renderDots() {
    chapterDots.innerHTML = spreads
      .map(
        (sp, idx) => `
        <button
          type="button"
          class="dot-btn ${idx === state.spreadIndex ? "is-active" : ""}"
          data-spread="${idx}"
        >
          ${sp.shortLabel}
        </button>
      `
      )
      .join("");

    chapterDots.querySelectorAll(".dot-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = Number(btn.dataset.spread);
        goToSpread(target);
      });
    });
  }

  function renderSpread() {
    const current = spreads[state.spreadIndex];
    toolbarChapter.textContent = current.title;
    leftPageLabel.textContent = "As Mikael has Written";
    rightPageLabel.textContent = current.title;
    leftPageNumber.textContent = current.pages[0];
    rightPageNumber.textContent = current.pages[1];

    btnPrevSpread.disabled = state.spreadIndex === 0;
    btnNextSpread.disabled = state.spreadIndex === spreads.length - 1;

    switch (current.id) {
      case "toc":
        renderTocSpread();
        break;
      case "profile":
        renderProfileSpread();
        break;
      case "education":
        renderEducationSpread();
        break;
      case "expertise":
        renderExpertiseSpread();
        break;
      case "translations":
        renderTranslationsSpread();
        break;
      case "core":
        renderCoreSpread();
        break;
    }

    renderDots();
  }

  /* ==================== 0. TABLE OF CONTENTS ==================== */
  function renderTocSpread() {
    leftPageContent.innerHTML = `
      <p class="chapter-eyebrow">First Page &bull; Main Index</p>
      <h2 class="chapter-heading">Table of Contents</h2>
      <p class="chapter-lead">
        Select any chapter below to open its subsections and explore Mikael Ari Wibisono's academic, translation, and editorial portfolio.
      </p>

      <ul class="toc-list">
        <li>
          <button type="button" class="toc-item-btn" data-go-spread="1">
            <span class="toc-item-num">1.</span>
            <span class="toc-item-text">
              <span class="toc-item-title">Personal Profile</span>
              <span class="toc-item-sub">Personal Information &amp; Professional Profile</span>
            </span>
            <span class="toc-item-page">p. 3 &rarr;</span>
          </button>
        </li>
        <li>
          <button type="button" class="toc-item-btn" data-go-spread="2">
            <span class="toc-item-num">2.</span>
            <span class="toc-item-text">
              <span class="toc-item-title">Education</span>
              <span class="toc-item-sub">Postgraduate, Undergraduate &amp; Schooling History</span>
            </span>
            <span class="toc-item-page">p. 5 &rarr;</span>
          </button>
        </li>
        <li>
          <button type="button" class="toc-item-btn" data-go-spread="3">
            <span class="toc-item-num">3.</span>
            <span class="toc-item-text">
              <span class="toc-item-title">Professional Expertise</span>
              <span class="toc-item-sub">Legal Translation, Teaching &amp; Journalism Roles</span>
            </span>
            <span class="toc-item-page">p. 7 &rarr;</span>
          </button>
        </li>
        <li>
          <button type="button" class="toc-item-btn" data-go-spread="4">
            <span class="toc-item-num">4.</span>
            <span class="toc-item-text">
              <span class="toc-item-title">Translations Specialties</span>
              <span class="toc-item-sub">Bilingual, Legal, Academic, QA &amp; Linguistic Research</span>
            </span>
            <span class="toc-item-page">p. 9 &rarr;</span>
          </button>
        </li>
        <li>
          <button type="button" class="toc-item-btn" data-go-spread="5">
            <span class="toc-item-num">5.</span>
            <span class="toc-item-text">
              <span class="toc-item-title">Core area of expertise</span>
              <span class="toc-item-sub">Core Competencies, Technical Skills &amp; Attributes</span>
            </span>
            <span class="toc-item-page">p. 11 &rarr;</span>
          </button>
        </li>
      </ul>
    `;

    rightPageContent.innerHTML = `
      <p class="chapter-eyebrow">Preface &amp; Author's Note</p>
      <h2 class="chapter-heading">As Mikael has Written</h2>

      <div class="epigraph-box">
        <p class="epigraph-quote">
          "${cvData.personal.motto}"
        </p>
        <p class="epigraph-caption">&mdash; Professional Motto, Mikael Ari Wibisono</p>
      </div>

      <div class="mini-card">
        <h3>About This Interactive Volume</h3>
        <p>
          This portfolio presents the professional record of <strong>Mikael Ari Wibisono</strong>, an English–Indonesian legal and academic translator, English language educator, and former journalist based in Yogyakarta, Indonesia.
        </p>
      </div>

      <div class="mini-card">
        <h3>Quick Contact</h3>
        <p>
          <strong>Location:</strong> Condong Catur, Depok, Yogyakarta<br />
          <strong>Email:</strong> <a href="mailto:${cvData.personal.email}">${cvData.personal.email}</a><br />
          <strong>Telephone:</strong> ${cvData.personal.telephone}
        </p>
      </div>
    `;

    leftPageContent.querySelectorAll("[data-go-spread]").forEach((btn) => {
      btn.addEventListener("click", () => {
        goToSpread(Number(btn.dataset.goSpread));
      });
    });
  }

  /* ==================== 1. PERSONAL PROFILE ==================== */
  function renderProfileSpread() {
    const p = cvData.personal;
    const activeSub =
      p.profileSubsections.find((s) => s.id === state.activeProfileTab) || p.profileSubsections[0];

    leftPageContent.innerHTML = `
      <p class="chapter-eyebrow">Chapter 1 &bull; Subsection A</p>
      <h2 class="chapter-heading">Personal Information</h2>

      <div class="inline-portrait-row">
        <img
          src="assets/mikael-portrait.jpg"
          alt="Mikael Ari Wibisono"
          class="inline-portrait"
          onerror="this.style.display='none';"
        />
        <div>
          <strong style="font-family: var(--font-serif); font-size: 1.25rem; color: var(--accent-blue);">${p.fullName}</strong>
          <p style="margin: 0.2rem 0 0; font-size: 0.82rem; color: var(--ink-muted);">
            Professional Translator &bull; English Language Educator
          </p>
        </div>
      </div>

      <div class="info-grid">
        <div class="info-row">
          <span class="info-label">Full Name</span>
          <span class="info-val">${p.fullName}</span>
        </div>
        <div class="info-row">
          <span class="info-label">Birth</span>
          <span class="info-val">${p.birth}</span>
        </div>
        <div class="info-row">
          <span class="info-label">Gender</span>
          <span class="info-val">${p.gender}</span>
        </div>
        <div class="info-row">
          <span class="info-label">Address</span>
          <span class="info-val">${p.address}</span>
        </div>
        <div class="info-row">
          <span class="info-label">Telephone</span>
          <span class="info-val">${p.telephone}</span>
        </div>
        <div class="info-row">
          <span class="info-label">Email</span>
          <span class="info-val"><a href="mailto:${p.email}">${p.email}</a></span>
        </div>
      </div>

      <div class="epigraph-box" style="margin-top: 1.15rem; margin-bottom: 0;">
        <p class="epigraph-quote" style="font-size: 1.05rem;">"${p.motto}"</p>
        <p class="epigraph-caption">Professional Motto</p>
      </div>
    `;

    rightPageContent.innerHTML = `
      <p class="chapter-eyebrow">Chapter 1 &bull; Subsection B</p>
      <h2 class="chapter-heading">Professional Profile</h2>

      <div class="sub-tabs-horizontal" role="tablist" aria-label="Professional profile subsections">
        ${p.profileSubsections
          .map(
            (sub) => `
          <button
            type="button"
            class="tab-chip ${sub.id === activeSub.id ? "is-active" : ""}"
            data-profile-tab="${sub.id}"
          >
            ${sub.title}
          </button>
        `
          )
          .join("")}
      </div>

      <div class="detail-panel">
        <span class="detail-badge">Professional Profile</span>
        <h3 class="detail-title">${activeSub.title}</h3>
        ${activeSub.paragraphs.map((text) => `<p class="detail-paragraph">${text}</p>`).join("")}
      </div>
    `;

    rightPageContent.querySelectorAll("[data-profile-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeProfileTab = btn.dataset.profileTab;
        renderProfileSpread();
      });
    });
  }

  /* ==================== 2. EDUCATION ==================== */
  function renderEducationSpread() {
    const ed = cvData.education;

    leftPageContent.innerHTML = `
      <p class="chapter-eyebrow">Chapter 2 &bull; Subsection A</p>
      <h2 class="chapter-heading">Higher Education</h2>
      <p class="chapter-lead">
        University degrees and ongoing postgraduate research in Yogyakarta, Indonesia.
      </p>

      <div class="timeline">
        ${ed.higherEducation
          .map(
            (item) => `
          <div class="mini-card">
            <span class="detail-badge">${item.period}</span>
            <h3>${item.institution}</h3>
            <p style="font-weight: 600; color: var(--accent-blue); margin-bottom: 0.35rem;">${item.program}</p>
            <p>${item.details}</p>
          </div>
        `
          )
          .join("")}
      </div>
    `;

    rightPageContent.innerHTML = `
      <p class="chapter-eyebrow">Chapter 2 &bull; Subsection B</p>
      <h2 class="chapter-heading">Schooling History</h2>
      <p class="chapter-lead">
        Foundational education across Jakarta, Makassar, Semarang, and Yogyakarta (2000–2012).
      </p>

      <div class="timeline">
        ${ed.schooling
          .map(
            (item) => `
          <div class="timeline-item">
            <div class="timeline-period">${item.period}</div>
            <h3 class="timeline-school">${item.institution}</h3>
            <p class="timeline-desc">${item.program}</p>
          </div>
        `
          )
          .join("")}
      </div>
    `;
  }

  /* ==================== 3. PROFESSIONAL EXPERTISE ==================== */
  function renderExpertiseSpread() {
    const activeRole =
      cvData.expertise.find((r) => r.id === state.activeRoleId) || cvData.expertise[0];

    leftPageContent.innerHTML = `
      <p class="chapter-eyebrow">Chapter 3 &bull; Career Subsections</p>
      <h2 class="chapter-heading">Professional Expertise</h2>
      <p class="chapter-lead">
        Select a role below to inspect responsibilities and contributions across legal translation, teaching, and journalism.
      </p>

      <div class="sub-nav">
        ${cvData.expertise
          .map(
            (item) => `
          <button
            type="button"
            class="sub-pill ${item.id === activeRole.id ? "is-active" : ""}"
            data-role-id="${item.id}"
          >
            <span class="sub-pill-title">${item.role}</span>
            <span class="sub-pill-meta">${item.organization} &bull; ${item.period}</span>
          </button>
        `
          )
          .join("")}
      </div>
    `;

    rightPageContent.innerHTML = `
      <p class="chapter-eyebrow">Role Details</p>
      <h2 class="chapter-heading">${activeRole.role}</h2>

      <div class="detail-panel">
        <span class="detail-badge">${activeRole.period}</span>
        <h3 class="detail-title">${activeRole.organization}</h3>
        <p class="detail-subtitle">Key Responsibilities &amp; Deliverables</p>
        <ul class="detail-list">
          ${activeRole.bullets.map((b) => `<li>${b}</li>`).join("")}
        </ul>
      </div>
    `;

    leftPageContent.querySelectorAll("[data-role-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeRoleId = btn.dataset.roleId;
        renderExpertiseSpread();
      });
    });
  }

  /* ==================== 4. TRANSLATIONS SPECIALTIES ==================== */
  function renderTranslationsSpread() {
    const activeSpec =
      cvData.translationSpecialties.find((s) => s.id === state.activeSpecialtyId) ||
      cvData.translationSpecialties[0];

    leftPageContent.innerHTML = `
      <p class="chapter-eyebrow">Chapter 4 &bull; Specializations</p>
      <h2 class="chapter-heading">Translations Specialties</h2>
      <p class="chapter-lead">
        Choose a specialization pillar to view core methodologies and professional competencies.
      </p>

      <div class="sub-nav">
        ${cvData.translationSpecialties
          .map(
            (spec) => `
          <button
            type="button"
            class="sub-pill ${spec.id === activeSpec.id ? "is-active" : ""}"
            data-spec-id="${spec.id}"
          >
            <span class="sub-pill-title">${spec.number}. ${spec.title}</span>
          </button>
        `
          )
          .join("")}
      </div>
    `;

    rightPageContent.innerHTML = `
      <p class="chapter-eyebrow">Specialization ${activeSpec.number}</p>
      <h2 class="chapter-heading">${activeSpec.title}</h2>

      <div class="detail-panel">
        <span class="detail-badge">Professional Competency</span>
        <p class="detail-subtitle">Scope &amp; Quality Standards</p>
        <ul class="detail-list">
          ${activeSpec.bullets.map((b) => `<li>${b}</li>`).join("")}
        </ul>
      </div>
    `;

    leftPageContent.querySelectorAll("[data-spec-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeSpecialtyId = btn.dataset.specId;
        renderTranslationsSpread();
      });
    });
  }

  /* ==================== 5. CORE AREA OF EXPERTISE ==================== */
  function renderCoreSpread() {
    const ce = cvData.coreExpertise;
    const activeComp =
      ce.competencies.find((c) => c.id === state.activeCompetencyId) || ce.competencies[0];

    leftPageContent.innerHTML = `
      <p class="chapter-eyebrow">Chapter 5 &bull; Core Competencies</p>
      <h2 class="chapter-heading">Core area of expertise</h2>
      <p class="chapter-lead">
        Select an area of expertise to read its full summary.
      </p>

      <div class="sub-nav">
        ${ce.competencies
          .map(
            (comp) => `
          <button
            type="button"
            class="sub-pill ${comp.id === activeComp.id && state.activeCoreTab === "competencies" ? "is-active" : ""}"
            data-comp-id="${comp.id}"
          >
            <span class="sub-pill-title">${comp.title}</span>
          </button>
        `
          )
          .join("")}
      </div>
    `;

    let rightPanelHtml = "";
    if (state.activeCoreTab === "competencies") {
      rightPanelHtml = `
        <div class="detail-panel">
          <span class="detail-badge">Core Competency</span>
          <h3 class="detail-title">${activeComp.title}</h3>
          <p class="detail-paragraph">${activeComp.description}</p>
        </div>
      `;
    } else if (state.activeCoreTab === "technical") {
      rightPanelHtml = `
        <div class="detail-panel">
          <span class="detail-badge">Technical &amp; Computer Skills</span>
          <ul class="detail-list">
            ${ce.technicalSkills
              .map((sk) => `<li><strong>${sk.name}:</strong> ${sk.detail}</li>`)
              .join("")}
          </ul>
        </div>
      `;
    } else {
      rightPanelHtml = `
        <div class="detail-panel">
          <span class="detail-badge">Personal &amp; Professional Attributes</span>
          <ul class="detail-list" style="margin-bottom: 1rem;">
            ${ce.attributes.map((attr) => `<li>${attr}</li>`).join("")}
          </ul>
          <p class="detail-paragraph" style="margin-bottom: 0;">
            <strong>References:</strong> ${ce.references}
          </p>
        </div>
      `;
    }

    rightPageContent.innerHTML = `
      <p class="chapter-eyebrow">Chapter 5 &bull; Details &amp; Skills</p>
      <h2 class="chapter-heading">Competencies &amp; Skills</h2>

      <div class="sub-tabs-horizontal">
        <button
          type="button"
          class="tab-chip ${state.activeCoreTab === "competencies" ? "is-active" : ""}"
          data-core-tab="competencies"
        >
          Core Expertise
        </button>
        <button
          type="button"
          class="tab-chip ${state.activeCoreTab === "technical" ? "is-active" : ""}"
          data-core-tab="technical"
        >
          Technical Skills
        </button>
        <button
          type="button"
          class="tab-chip ${state.activeCoreTab === "attributes" ? "is-active" : ""}"
          data-core-tab="attributes"
        >
          Attributes &amp; References
        </button>
      </div>

      ${rightPanelHtml}
    `;

    leftPageContent.querySelectorAll("[data-comp-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeCoreTab = "competencies";
        state.activeCompetencyId = btn.dataset.compId;
        renderCoreSpread();
      });
    });

    rightPageContent.querySelectorAll("[data-core-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeCoreTab = btn.dataset.coreTab;
        renderCoreSpread();
      });
    });
  }

  /* ==================== EVENT BINDINGS ==================== */
  btnOpenBook.addEventListener("click", openBook);
  btnCloseBook.addEventListener("click", closeBook);
  btnToc.addEventListener("click", () => goToSpread(0));
  btnPrevSpread.addEventListener("click", () => goToSpread(state.spreadIndex - 1));
  btnNextSpread.addEventListener("click", () => goToSpread(state.spreadIndex + 1));

  document.addEventListener("keydown", (event) => {
    if (openBookView.hidden) return;
    if (event.key === "ArrowRight") {
      goToSpread(state.spreadIndex + 1);
    } else if (event.key === "ArrowLeft") {
      goToSpread(state.spreadIndex - 1);
    } else if (event.key === "Escape") {
      goToSpread(0);
    }
  });
})();