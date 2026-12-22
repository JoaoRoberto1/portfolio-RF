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
      navProjects: "Projetos",
      projectsPageTitle: "Projetos — Roberto Felix",
      projectsMetaDescription: "Conheça o NexoDesk e os projetos de Roberto Felix. Interfaces, aplicações web e experiências em desenvolvimento.",
      projectsEyebrow: "Da ideia à interface",
      projectsTitle: "Projetos.",
      projectsIntro: "Aplicações que venho construindo e aprimorando.",
      projectCategory: "Aplicação web · Full stack",
      projectTagline: "Atendimento organizado, do pedido à solução.",
      projectSummary: "Uma central para abrir, acompanhar e gerenciar chamados. Painel com indicadores, histórico de atendimento e uma experiência em português e inglês.",
      projectDiscover: "Conheça o projeto",
      projectDiscoverLabel: "Conheça o projeto NexoDesk",
      projectMetaLabel: "Informações do projeto",
      projectYearLabel: "Ano",
      projectStatusLabel: "Status",
      projectStatus: "Em evolução",
      projectStackLabel: "Tecnologias",
      projectSourceLabel: "Código-fonte",
      galleryExpand: "Ampliar captura de tela",
      galleryExpandShort: "Ampliar",
      galleryLabel: "Capturas do NexoDesk",
      galleryDemoNote: "Capturas da aplicação com dados fictícios de demonstração.",
      galleryClose: "Fechar imagem ampliada",
      galleryCloseShort: "Fechar",
      galleryPrevious: "Captura anterior",
      galleryNext: "Próxima captura",
      screenLight: "Painel · Tema claro",
      screenDark: "Painel · Tema escuro",
      screenTicket: "Chamado · Histórico de atendimento",
      screenHome: "Central · Abertura e acompanhamento",
      screenMobile: "Central · Versão mobile",
      screenLightAlt: "Painel do NexoDesk no tema claro, com indicadores e gráficos de atendimento.",
      screenDarkAlt: "Painel do NexoDesk no tema escuro, com superfícies em azul e gráficos de atendimento.",
      screenTicketAlt: "Detalhe de um chamado do NexoDesk, com responsável, histórico de mensagens e anexo.",
      screenHomeAlt: "Central do NexoDesk, com abertura de chamados e consulta por matrícula.",
      screenMobileAlt: "Central do NexoDesk adaptada à tela de um celular.",
      featureTrackingTitle: "Do pedido à resolução",
      featureTrackingText: "Acompanhamento por matrícula, responsáveis, prazos e conversas reunidos em cada chamado.",
      featureDashboardTitle: "Uma visão da operação",
      featureDashboardText: "Indicadores por situação, área e unidade, com filtros para explorar os atendimentos.",
      featureInterfaceTitle: "Uma interface, mais escolhas",
      featureInterfaceText: "Temas claro e escuro, português e inglês e controles com movimento elástico.",
      featureServiceTitle: "Detalhes que ficam registrados",
      featureServiceText: "Anexos, peças e serviços associados ao atendimento, além de ordens de serviço em PDF.",
      contributionTitle: "O que trabalhei aqui",
      contributionText: "Personalizei a central de atendimento, refinei os temas para melhorar a leitura e adicionei os controles de idioma e aparência. Também preparei cenários de demonstração para explorar os fluxos e apresentar o sistema.",
      backToPortfolio: "Voltar ao portfólio",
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
      navProjects: "Projects",
      projectsPageTitle: "Projects — Roberto Felix",
      projectsMetaDescription: "Explore NexoDesk and Roberto Felix's projects. Interfaces, web applications, and work in progress.",
      projectsEyebrow: "From idea to interface",
      projectsTitle: "Projects.",
      projectsIntro: "Applications I'm building and improving.",
      projectCategory: "Web application · Full stack",
      projectTagline: "Organized support, from request to resolution.",
      projectSummary: "A central place to submit, track, and manage support tickets. A dashboard with metrics, conversation history, and an experience in Portuguese and English.",
      projectDiscover: "Explore the project",
      projectDiscoverLabel: "Explore the NexoDesk project",
      projectMetaLabel: "Project information",
      projectYearLabel: "Year",
      projectStatusLabel: "Status",
      projectStatus: "In progress",
      projectStackLabel: "Technologies",
      projectSourceLabel: "Source code",
      galleryExpand: "Enlarge screenshot",
      galleryExpandShort: "Enlarge",
      galleryLabel: "NexoDesk screenshots",
      galleryDemoNote: "Application screenshots with fictional demonstration data.",
      galleryClose: "Close enlarged image",
      galleryCloseShort: "Close",
      galleryPrevious: "Previous screenshot",
      galleryNext: "Next screenshot",
      screenLight: "Dashboard · Light theme",
      screenDark: "Dashboard · Dark theme",
      screenTicket: "Ticket · Conversation history",
      screenHome: "Support center · Submit and track",
      screenMobile: "Support center · Mobile view",
      screenLightAlt: "NexoDesk dashboard in the light theme, with support metrics and charts.",
      screenDarkAlt: "NexoDesk dashboard in the dark theme, with blue surfaces and support charts.",
      screenTicketAlt: "NexoDesk ticket detail, showing the assignee, message history, and an attachment.",
      screenHomeAlt: "NexoDesk support center, with ticket creation and tracking by requester code.",
      screenMobileAlt: "NexoDesk support center adapted to a mobile screen.",
      featureTrackingTitle: "From request to resolution",
      featureTrackingText: "Tracking by requester code, with assignees, deadlines, and conversations in each ticket.",
      featureDashboardTitle: "A view of daily operations",
      featureDashboardText: "Metrics by status, department, and location, with filters to explore support activity.",
      featureInterfaceTitle: "One interface, more choices",
      featureInterfaceText: "Light and dark themes, Portuguese and English, and controls with elastic motion.",
      featureServiceTitle: "A record of every detail",
      featureServiceText: "Attachments, parts, and services linked to each ticket, plus PDF work orders.",
      contributionTitle: "What I worked on",
      contributionText: "I customized the support center, refined the themes for better readability, and added language and appearance controls. I also prepared demonstration scenarios to explore the workflows and present the application.",
      backToPortfolio: "Back to portfolio",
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

  const gallery = document.querySelector("[data-gallery]");
  const viewer = document.querySelector(".gallery-viewer");
  if (gallery && viewer && typeof viewer.showModal === "function") {
    const thumbnails = [...gallery.querySelectorAll("[data-gallery-thumbnail]")];
    const stage = gallery.querySelector("[data-gallery-open]");
    const stageImage = gallery.querySelector("[data-gallery-image]");
    const caption = gallery.querySelector("[data-gallery-caption]");
    const fullImage = viewer.querySelector("[data-gallery-full]");
    const viewerCaption = viewer.querySelector("[data-gallery-viewer-caption]");
    let current = 0;

    function selectScreenshot(index) {
      current = (index + thumbnails.length) % thumbnails.length;
      const thumbnail = thumbnails[current];
      const content = translations[switcher.dataset.language];
      stage.href = thumbnail.href;
      [stageImage, fullImage].forEach(image => {
        image.src = thumbnail.href;
        image.dataset.i18nAlt = thumbnail.dataset.alt;
        image.alt = content[thumbnail.dataset.alt];
      });
      [caption, viewerCaption].forEach(element => {
        element.dataset.i18n = thumbnail.dataset.caption;
        element.textContent = content[thumbnail.dataset.caption];
      });
      thumbnails.forEach((element, position) => {
        if (position === current) element.setAttribute("aria-current", "true");
        else element.removeAttribute("aria-current");
      });
    }

    thumbnails.forEach((thumbnail, index) => {
      thumbnail.addEventListener("click", event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        selectScreenshot(index);
      });
    });
    stage.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      viewer.showModal();
      document.body.classList.add("viewer-open");
    });
    viewer.querySelector("[data-gallery-close]").addEventListener("click", () => viewer.close());
    viewer.querySelector("[data-gallery-prev]").addEventListener("click", () => selectScreenshot(current - 1));
    viewer.querySelector("[data-gallery-next]").addEventListener("click", () => selectScreenshot(current + 1));
    viewer.addEventListener("keydown", event => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        selectScreenshot(current + (event.key === "ArrowRight" ? 1 : -1));
      }
    });
    viewer.addEventListener("click", event => {
      if (event.target !== viewer) return;
      const bounds = viewer.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) viewer.close();
    });
    viewer.addEventListener("close", () => {
      document.body.classList.remove("viewer-open");
    });
  }
})();
