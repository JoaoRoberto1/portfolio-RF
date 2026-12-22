(() => {
  "use strict";

  const translations = {
    pt: {
      pageTitle: "Roberto Felix — Engenheiro de software",
      metaDescription: "Roberto Felix, engenheiro de software na Angola Cables. Desenvolvimento full stack, aplicações corporativas, integração de sistemas e automação.",
      skipLink: "Pular para o conteúdo",
      brandLabel: "Roberto Felix — início",
      navigationLabel: "Navegação principal",
      footerNavigationLabel: "Contato",
      languageLabel: "Idioma atual: português. Mudar para inglês.",
      navHome: "Início",
      navAbout: "Sobre",
      headline: "Engenheiro de software na Angola Cables, com foco em aplicações corporativas e integração de sistemas.",
      portraitAlt: "Retrato ilustrado de Roberto Felix com blazer azul.",
      bioWork: "Atuo do frontend ao backend, transformando necessidades do negócio em aplicações, APIs e integrações que apoiam o dia a dia das empresas.",
      bioApproach: "Valorizo código bem estruturado e soluções fáceis de manter. Trabalho com TypeScript, Node.js, React, Angular e Laravel, da análise de requisitos à entrega.",
      bioEducation: "Curso Análise e Desenvolvimento de Sistemas na Universidade de Fortaleza (UNIFOR). Tenho interesse especial em arquitetura de software e automação.",
      experienceLabel: "Meu trabalho",
      experienceSince: "Desde",
      experienceSummary: "Desenvolvo aplicações completas, integro sistemas e automatizo processos. Meu foco é criar soluções úteis no dia a dia e fáceis de manter e evoluir.",
      experienceProfile: "Mais no LinkedIn",
      dateSeptember2026: "set. de 2026",
      dateAugust2025: "ago. de 2025",
      datePresent: "atual",
      angolaRole: "Engenheiro de software",
      angolaDescription: "Desenvolvo aplicações corporativas e integro sistemas que apoiam as operações da empresa. Também automatizo processos e trabalho em melhorias de desempenho, segurança e experiência de uso.",
      rbsRole: "Desenvolvedor full stack",
      rbsDescription: "Desenvolvi e evoluí aplicações web corporativas, atuando no frontend e no backend. Trabalhei na integração de APIs e em melhorias de desempenho e experiência do usuário."
    },
    en: {
      pageTitle: "Roberto Felix — Software Engineer",
      metaDescription: "Roberto Felix, software engineer at Angola Cables. Full stack development, enterprise applications, systems integration, and automation.",
      skipLink: "Skip to content",
      brandLabel: "Roberto Felix — home",
      navigationLabel: "Main navigation",
      footerNavigationLabel: "Contact",
      languageLabel: "Current language: English. Switch to Portuguese.",
      navHome: "Home",
      navAbout: "About",
      headline: "Software engineer at Angola Cables, focused on enterprise applications and systems integration.",
      portraitAlt: "Illustrated portrait of Roberto Felix wearing a blue blazer.",
      bioWork: "I work across frontend and backend development, turning business needs into applications, APIs, and integrations that support day-to-day operations.",
      bioApproach: "I value well-structured code and maintainable solutions. I work with TypeScript, Node.js, React, Angular, and Laravel, from requirements analysis through delivery.",
      bioEducation: "I'm studying Systems Analysis and Development at the University of Fortaleza (UNIFOR), with a particular interest in software architecture and automation.",
      experienceLabel: "My work",
      experienceSince: "Since",
      experienceSummary: "I build full stack applications, integrate systems, and automate processes. I focus on solutions that are useful every day and easy to maintain and extend.",
      experienceProfile: "More on LinkedIn",
      dateSeptember2026: "Sep 2026",
      dateAugust2025: "Aug 2025",
      datePresent: "present",
      angolaRole: "Software Engineer",
      angolaDescription: "I develop enterprise applications and integrate systems that support the company's operations. I also automate processes and improve performance, security, and usability.",
      rbsRole: "Full Stack Developer",
      rbsDescription: "I developed and improved enterprise web applications, working across frontend and backend. I integrated APIs and improved application performance and user experience."
    }
  };

  const storageKey = "portfolio-rf-language";
  const locales = { pt: "pt-BR", en: "en" };
  const switcher = document.querySelector(".language-switcher");
  const textElements = document.querySelectorAll("[data-i18n]");
  const labelElements = document.querySelectorAll("[data-i18n-aria-label]");
  const contentElements = document.querySelectorAll("[data-i18n-content]");
  const imageElements = document.querySelectorAll("[data-i18n-alt]");

  function applyLanguage(language) {
    const selected = language === "en" ? "en" : "pt";
    const content = translations[selected];

    document.documentElement.lang = locales[selected];
    textElements.forEach(element => {
      element.textContent = content[element.dataset.i18n];
    });
    labelElements.forEach(element => {
      element.setAttribute("aria-label", content[element.dataset.i18nAriaLabel]);
    });
    contentElements.forEach(element => {
      element.setAttribute("content", content[element.dataset.i18nContent]);
    });
    imageElements.forEach(element => {
      element.setAttribute("alt", content[element.dataset.i18nAlt]);
    });
    switcher.dataset.language = selected;
  }

  let savedLanguage = "pt";
  try {
    savedLanguage = localStorage.getItem(storageKey) || "pt";
  } catch {
    // A página continua em português quando o armazenamento está indisponível.
  }

  applyLanguage(savedLanguage);

  switcher.addEventListener("click", () => {
    const language = switcher.dataset.language === "pt" ? "en" : "pt";
    switcher.dataset.animated = "true";
    applyLanguage(language);
    try {
      localStorage.setItem(storageKey, language);
    } catch {
      // A troca continua funcionando mesmo sem salvar a preferência.
    }
  });

  switcher.hidden = false;
})();
