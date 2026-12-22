/* ==========================================================================
   NILE TECH SOLUTIONS & CONSULTING — MAIN SCRIPT
   Features:
   - Bilingual EN / AR switcher with automatic LTR / RTL layout switching
   - Mobile navigation menu toggle
   - Subtle scroll-reveal animations & sticky header shadow
   - Front-end contact form validation & backend integration notice
   ========================================================================== */

const translations = {
  en: {
    "brand.name": "NILE TECH",
    "brand.sub": "Solutions & Consulting",

    "nav.home": "Home",
    "nav.about": "About Us",
    "nav.services": "Services",
    "nav.industries": "Industries",
    "nav.approach": "Our Approach",
    "nav.work": "Our Work",
    "nav.contact": "Contact Us",

    "hero.badge": "Technology Consulting • Egypt, Sudan & MENA",
    "hero.title": "Transforming Businesses Through Intelligent Technology.",
    "hero.subtitle": "We help businesses work smarter through AI automation, data analytics, and innovative digital solutions.",
    "hero.btnServices": "Explore Our Services",
    "hero.btnContact": "Contact Us",
    "hero.node1": "AI Automation",
    "hero.node2": "Data Analytics",
    "hero.node3": "Digital Solutions",
    "hero.node4": "System Integration",

    "about.eyebrow": "Who We Are",
    "about.title": "About Nile Tech Solutions & Consulting",
    "about.lead": "NILE TECH operates remotely from Egypt, partnering with startups and small-to-medium businesses across Egypt, Sudan, and the wider MENA region to modernize operations through intelligent technology, automation, and data-driven decision making.",
    "about.missionTitle": "Our Mission",
    "about.missionText": "To empower growing businesses with practical, intelligent technology solutions that streamline daily workflows, reduce manual effort, and support clearer strategic decisions.",
    "about.visionTitle": "Our Vision",
    "about.visionText": "To be a trusted technology consulting partner for startups and SMEs across Egypt, Sudan, and the MENA region as they adopt AI, analytics, and modern digital tools.",
    "about.commitTitle": "Our Commitment",
    "about.commitText": "We focus on clarity, reliability, and measurable operational fit—ensuring every recommendation and digital solution directly serves your business goals.",
    "about.foundersTitle": "Leadership & Founders",
    "about.founder1Name": "Makki Ahmed Makki",
    "about.founder1Role": "Founder & CEO",
    "about.founder2Name": "Mohmmed Hassan Adam",
    "about.founder2Role": "Co-Founder, AI Solutions",

    "services.eyebrow": "What We Do",
    "services.title": "Our Services",
    "services.lead": "Tailored consulting and implementation services designed to help startups and SMEs operate smarter and scale sustainably.",
    "services.s1Title": "AI Solutions & Automation",
    "services.s1Desc": "Automate repetitive tasks, enhance customer interactions, and integrate intelligent tools into your daily business workflows.",
    "services.s2Title": "Data Analytics & Business Intelligence",
    "services.s2Desc": "Turn raw business data into clear dashboards, actionable insights, and reliable reporting for better decision making.",
    "services.s3Title": "IT Consulting & Network Planning",
    "services.s3Desc": "Practical guidance on technology roadmaps, infrastructure planning, and reliable network architecture for growing teams.",
    "services.s4Title": "Website Development & Digital Solutions",
    "services.s4Desc": "Responsive, modern websites and digital platforms built to strengthen your online presence and serve your customers effectively.",
    "services.s5Title": "System Integration & Workflow Optimization",
    "services.s5Desc": "Connect your software tools, remove operational bottlenecks, and build smoother end-to-end processes across departments.",

    "industries.eyebrow": "Sectors We Aim To Serve",
    "industries.title": "Industries",
    "industries.lead": "Our consulting approach adapts to the operational realities of diverse sectors across the region.",
    "industries.i1": "Retail & E-commerce",
    "industries.i2": "Education & Training",
    "industries.i3": "Professional Services",
    "industries.i4": "Logistics & Distribution",
    "industries.i5": "Small and Medium Businesses (SMEs)",

    "approach.eyebrow": "How We Work",
    "approach.title": "Our Approach",
    "approach.lead": "A clear, structured four-step methodology to take your business from challenge to measurable improvement.",
    "approach.step1Title": "Discover",
    "approach.step1Desc": "Understand the client’s needs.",
    "approach.step2Title": "Design",
    "approach.step2Desc": "Develop the right technology strategy.",
    "approach.step3Title": "Deliver",
    "approach.step3Desc": "Implement the proposed solution.",
    "approach.step4Title": "Improve",
    "approach.step4Desc": "Monitor performance and optimize results.",

    "work.eyebrow": "Portfolio & Case Studies",
    "work.title": "Our Work",
    "work.lead": "This space is reserved for upcoming projects and case studies. We do not publish fictional clients or fabricated results—real engagements will be featured here as they are completed.",
    "work.tag": "Placeholder • Coming Soon",
    "work.card1Title": "Future Case Study 01",
    "work.card1Desc": "Reserved for an upcoming AI Solutions & Automation project summary.",
    "work.card2Title": "Future Case Study 02",
    "work.card2Desc": "Reserved for an upcoming Data Analytics & Business Intelligence engagement.",
    "work.card3Title": "Future Case Study 03",
    "work.card3Desc": "Reserved for an upcoming Website Development & System Integration project.",

    "contact.eyebrow": "Get In Touch",
    "contact.title": "Contact Us",
    "contact.lead": "Ready to discuss how intelligent technology can support your business? Reach out to start a conversation.",
    "contact.locLabel": "Operating Base",
    "contact.locValue": "Remote from Egypt — Serving Egypt, Sudan & MENA",
    "contact.emailLabel": "Email",
    "contact.emailPlaceholder": "[Placeholder: Replace with company email]",
    "contact.phoneLabel": "Phone / WhatsApp",
    "contact.phonePlaceholder": "[Placeholder: Replace with business phone]",
    "contact.socialLabel": "Social Profiles",
    "contact.socialPlaceholder": "[Placeholder: Add LinkedIn / social links here]",
    "contact.notice": "Note: This is a static front-end form. To actually send and receive messages, connect it to a backend API or an email service (such as Formspree, EmailJS, or a custom server).",
    "contact.labelName": "Name",
    "contact.labelEmail": "Email",
    "contact.labelCompany": "Company",
    "contact.labelService": "Service Required",
    "contact.labelMessage": "Message",
    "contact.optSelect": "Select a service",
    "contact.phName": "Your full name",
    "contact.phEmail": "you@company.com",
    "contact.phCompany": "Company or startup name",
    "contact.phMessage": "Briefly describe your goals or challenge...",
    "contact.btnSubmit": "Send Message",
    "contact.msgInvalid": "Please fill in all required fields (Name, Email, Service, and Message).",
    "contact.msgDemo": "Form validated successfully. No message was sent because this static site still needs an email service or backend integration.",

    "footer.company": "Nile Tech Solutions & Consulting",
    "footer.tagline": "Transforming Businesses Through Intelligent Technology.",
    "footer.rights": "Nile Tech Solutions & Consulting. All rights reserved."
  },

  ar: {
    "brand.name": "نايل تك",
    "brand.sub": "للحلول والاستشارات التقنية",

    "nav.home": "الرئيسية",
    "nav.about": "من نحن",
    "nav.services": "خدماتنا",
    "nav.industries": "القطاعات",
    "nav.approach": "منهجيتنا",
    "nav.work": "أعمالنا",
    "nav.contact": "تواصل معنا",

    "hero.badge": "استشارات تقنية • مصر، السودان والشرق الأوسط وشمال أفريقيا",
    "hero.title": "نحوّل الأعمال من خلال التقنية الذكية.",
    "hero.subtitle": "نساعد الشركات على العمل بذكاء أكبر من خلال أتمتة الذكاء الاصطناعي، وتحليل البيانات، والحلول الرقمية المبتكرة.",
    "hero.btnServices": "استكشف خدماتنا",
    "hero.btnContact": "تواصل معنا",
    "hero.node1": "أتمتة الذكاء الاصطناعي",
    "hero.node2": "تحليل البيانات",
    "hero.node3": "الحلول الرقمية",
    "hero.node4": "تكامل الأنظمة",

    "about.eyebrow": "من نحن",
    "about.title": "عن نايل تك للحلول والاستشارات",
    "about.lead": "تعمل نايل تك عن بُعد من مصر، وتدعم الشركات الناشئة والصغيرة والمتوسطة في مصر والسودان ومنطقة الشرق الأوسط وشمال أفريقيا لتطوير عملياتها عبر التقنية الذكية والأتمتة والقرارات المبنية على البيانات.",
    "about.missionTitle": "رسالتنا",
    "about.missionText": "تمكين الشركات النامية من خلال حلول تقنية عملية وذكية تبسّط سير العمل اليومي، وتقلّل الجهد اليدوي، وتدعم اتخاذ قرارات استراتيجية أوضح.",
    "about.visionTitle": "رؤيتنا",
    "about.visionText": "أن نكون الشريك التقني الموثوق للشركات الناشئة والصغيرة والمتوسطة في مصر والسودان والمنطقة خلال رحلتها نحو تبنّي الذكاء الاصطناعي والتحليلات والأدوات الرقمية الحديثة.",
    "about.commitTitle": "التزامنا",
    "about.commitText": "نركّز على الوضوح والموثوقية وملاءمة الحلول لطبيعة العمل، لضمان أن كل توصية وحل رقمي يخدم أهداف شركتك بشكل مباشر.",
    "about.foundersTitle": "القيادة والمؤسسون",
    "about.founder1Name": "مكي أحمد مكي",
    "about.founder1Role": "المؤسس والرئيس التنفيذي",
    "about.founder2Name": "محمد حسن آدم",
    "about.founder2Role": "شريك مؤسس، حلول الذكاء الاصطناعي",

    "services.eyebrow": "ماذا نقدم",
    "services.title": "خدماتنا",
    "services.lead": "خدمات استشارية وتنفيذية مصممة لمساعدة الشركات الناشئة والصغيرة والمتوسطة على العمل بكفاءة والنمو باستدامة.",
    "services.s1Title": "حلول وأتمتة الذكاء الاصطناعي",
    "services.s1Desc": "أتمتة المهام المتكررة، وتحسين التفاعل مع العملاء، ودمج الأدوات الذكية في سير العمل اليومي.",
    "services.s2Title": "تحليل البيانات وذكاء الأعمال",
    "services.s2Desc": "تحويل البيانات الخام إلى لوحات معلومات واضحة، ورؤى عملية، وتقارير موثوقة تدعم اتخاذ القرار.",
    "services.s3Title": "استشارات تقنية المعلومات وتخطيط الشبكات",
    "services.s3Desc": "توجيه عملي لخرائط الطريق التقنية، وتخطيط البنية التحتية، وتصميم شبكات موثوقة للفرق النامية.",
    "services.s4Title": "تطوير المواقع والحلول الرقمية",
    "services.s4Desc": "مواقع ومنصات رقمية حديثة ومتجاوبة تعزّز حضورك الرقمي وتخدم عملاءك بكفاءة.",
    "services.s5Title": "تكامل الأنظمة وتحسين سير العمل",
    "services.s5Desc": "ربط أدواتك البرمجية، وإزالة الاختناقات التشغيلية، وبناء عمليات أكثر سلاسة بين الأقسام.",

    "industries.eyebrow": "القطاعات المستهدفة",
    "industries.title": "القطاعات",
    "industries.lead": "يتكيّف نهجنا الاستشاري مع المتطلبات التشغيلية لمختلف القطاعات في المنطقة.",
    "industries.i1": "التجزئة والتجارة الإلكترونية",
    "industries.i2": "التعليم والتدريب",
    "industries.i3": "الخدمات المهنية",
    "industries.i4": "اللوجستيات والتوزيع",
    "industries.i5": "الشركات الصغيرة والمتوسطة",

    "approach.eyebrow": "كيف نعمل",
    "approach.title": "منهجيتنا",
    "approach.lead": "منهجية واضحة من أربع خطوات لنقل عملك من التحدي إلى تحسين ملموس.",
    "approach.step1Title": "اكتشاف",
    "approach.step1Desc": "فهم احتياجات العميل بدقة.",
    "approach.step2Title": "تصميم",
    "approach.step2Desc": "وضع الاستراتيجية التقنية المناسبة.",
    "approach.step3Title": "تنفيذ",
    "approach.step3Desc": "تطبيق الحل المقترح بكفاءة.",
    "approach.step4Title": "تحسين",
    "approach.step4Desc": "مراقبة الأداء وتحسين النتائج باستمرار.",

    "work.eyebrow": "المشاريع ودراسات الحالة",
    "work.title": "أعمالنا",
    "work.lead": "هذه المساحة مخصصة للمشاريع ودراسات الحالة القادمة. لا ننشر عملاء وهميين أو نتائج غير حقيقية—سيتم عرض الأعمال الفعلية هنا فور اكتمالها.",
    "work.tag": "نموذج مبدئي • قريبًا",
    "work.card1Title": "دراسة حالة مستقبلية 01",
    "work.card1Desc": "مخصصة لملخص مشروع قادم في مجال حلول وأتمتة الذكاء الاصطناعي.",
    "work.card2Title": "دراسة حالة مستقبلية 02",
    "work.card2Desc": "مخصصة لمشروع قادم في مجال تحليل البيانات وذكاء الأعمال.",
    "work.card3Title": "دراسة حالة مستقبلية 03",
    "work.card3Desc": "مخصصة لمشروع قادم في مجال تطوير المواقع وتكامل الأنظمة.",

    "contact.eyebrow": "ابدأ التواصل",
    "contact.title": "تواصل معنا",
    "contact.lead": "هل أنت مستعد لمناقشة كيف يمكن للتقنية الذكية أن تدعم أعمالك؟ تواصل معنا لبدء المحادثة.",
    "contact.locLabel": "مقر العمل",
    "contact.locValue": "عن بُعد من مصر — نخدم مصر والسودان ومنطقة MENA",
    "contact.emailLabel": "البريد الإلكتروني",
    "contact.emailPlaceholder": "[مكان مخصص: استبدله ببريد الشركة]",
    "contact.phoneLabel": "الهاتف / واتساب",
    "contact.phonePlaceholder": "[مكان مخصص: استبدله برقم العمل]",
    "contact.socialLabel": "حسابات التواصل الاجتماعي",
    "contact.socialPlaceholder": "[مكان مخصص: أضف رابط LinkedIn أو الحسابات هنا]",
    "contact.notice": "ملاحظة: هذا نموذج واجهة أمامية ثابت (Static). لإرسال واستقبال الرسائل فعليًا، يجب ربطه بخدمة بريد إلكتروني أو خادم خلفي (مثل Formspree أو EmailJS أو Backend مخصص).",
    "contact.labelName": "الاسم",
    "contact.labelEmail": "البريد الإلكتروني",
    "contact.labelCompany": "الشركة",
    "contact.labelService": "الخدمة المطلوبة",
    "contact.labelMessage": "الرسالة",
    "contact.optSelect": "اختر الخدمة",
    "contact.phName": "الاسم الكامل",
    "contact.phEmail": "you@company.com",
    "contact.phCompany": "اسم الشركة أو المشروع الناشئ",
    "contact.phMessage": "اشرح باختصار أهدافك أو التحدي الذي تواجهه...",
    "contact.btnSubmit": "إرسال الرسالة",
    "contact.msgInvalid": "يرجى تعبئة جميع الحقول المطلوبة (الاسم، البريد الإلكتروني، الخدمة، والرسالة).",
    "contact.msgDemo": "تم التحقق من النموذج بنجاح. لم يتم إرسال أي رسالة لأن هذا الموقع الثابت يحتاج أولًا إلى ربطه بخدمة بريد إلكتروني أو Backend.",

    "footer.company": "نايل تك للحلول والاستشارات التقنية",
    "footer.tagline": "نحوّل الأعمال من خلال التقنية الذكية.",
    "footer.rights": "نايل تك للحلول والاستشارات التقنية. جميع الحقوق محفوظة."
  }
};

// Track current active language
let currentLang = "en";

/**
 * Apply selected language ("en" or "ar") to the entire page,
 * updating text content, placeholders, document lang, and LTR/RTL direction.
 */
function setLanguage(lang) {
  currentLang = lang;
  const dict = translations[lang];
  const htmlEl = document.documentElement;

  htmlEl.lang = lang;
  htmlEl.dir = lang === "ar" ? "rtl" : "ltr";

  // Update page title
  document.title = lang === "ar"
    ? "نايل تك للحلول والاستشارات التقنية"
    : "Nile Tech Solutions & Consulting";

  // Update text nodes
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  // Update input/textarea placeholders
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key]) {
      el.setAttribute("placeholder", dict[key]);
    }
  });

  // Update active button state
  document.getElementById("btnEn").classList.toggle("active", lang === "en");
  document.getElementById("btnAr").classList.toggle("active", lang === "ar");

  // Clear previous form feedback when switching language
  const feedback = document.getElementById("formFeedback");
  if (feedback) {
    feedback.textContent = "";
    feedback.className = "form-feedback";
  }

  // Persist preference locally
  try {
    localStorage.setItem("nileTechLang", lang);
  } catch (e) {
    // Ignore storage restrictions if opened via certain local policies
  }
}

document.addEventListener("DOMContentLoaded", () => {
  // Footer year
  document.getElementById("year").textContent = new Date().getFullYear();

  // Language switcher buttons
  document.getElementById("btnEn").addEventListener("click", () => setLanguage("en"));
  document.getElementById("btnAr").addEventListener("click", () => setLanguage("ar"));

  // Restore saved language if available (defaults to English)
  try {
    const savedLang = localStorage.getItem("nileTechLang");
    if (savedLang === "ar") {
      setLanguage("ar");
    }
  } catch (e) {
    setLanguage("en");
  }

  // Mobile navigation toggle
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Close mobile menu when a link is clicked
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Sticky header shadow on scroll
  const header = document.getElementById("header");
  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 12);
  });

  // Scroll-reveal animation using IntersectionObserver
  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("visible"));
  }

  // Contact form handling (front-end validation only — no backend connected)
  const contactForm = document.getElementById("contactForm");
  const feedback = document.getElementById("formFeedback");

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const service = document.getElementById("service").value;
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !service || !message || !email.includes("@")) {
      feedback.textContent = translations[currentLang]["contact.msgInvalid"];
      feedback.className = "form-feedback error";
      return;
    }

    feedback.textContent = translations[currentLang]["contact.msgDemo"];
    feedback.className = "form-feedback info";
    contactForm.reset();
  });
});
