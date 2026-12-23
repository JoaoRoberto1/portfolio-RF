(() => {
  "use strict";

  const translations = {
    pt: {
      pageTitle: "Roberto Felix — Engenheiro de software",
      metaDescription: "Roberto Felix, engenheiro de software na Angola Cables. Desenvolvimento full stack, aplicações corporativas, APIs e integração de sistemas.",
      skipLink: "Pular para o conteúdo",
      brandLabel: "Roberto Felix — início",
      navigationLabel: "Navegação principal",
      footerNavigationLabel: "Contato",
      languageLabel: "Idioma atual: português. Mudar para inglês.",
      navHome: "Início",
      navAbout: "Sobre",
      navProjects: "Projetos",
      projectsPageTitle: "Projetos — Roberto Felix",
      projectsMetaDescription: "Conheça NexoDesk, Vitrine e Reserva API, projetos de Roberto Felix. Aplicações full stack, comércio eletrônico e backend para reservas.",
      projectsNavigation: "Explorar projetos",
      projectsEyebrow: "Da ideia à solução",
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
      vitrineCategory: "Loja virtual · Frontend",
      vitrineTagline: "Da primeira escolha aos bastidores da loja.",
      vitrineSummary: "E-commerce com painel administrativo, catálogo e checkout demonstrativo. Estado sincronizado entre abas e regras de negócio verificadas por 67 testes automatizados.",
      vitrineStackSummary: "JavaScript modular · Web Storage · Testes com Node.js",
      vitrineTestingLabel: "Testes",
      vitrineTestingStack: "67 testes automatizados com Node.js (node:test)",
      vitrineDiscoverLabel: "Conheça o projeto Vitrine",
      vitrineStatus: "Demo funcional",
      vitrineGalleryLabel: "Capturas da Vitrine",
      vitrineDemoNote: "Capturas reais da demonstração, com dados fictícios e sem compras ou cobranças reais.",
      vitrineScreenAdmin: "Gestão · Visão geral",
      vitrineScreenStore: "Loja · Coleção Essenciais",
      vitrineScreenProduct: "Produto · Cores e tamanhos",
      vitrineScreenCheckout: "Checkout · Pedido demonstrativo",
      vitrineScreenOrder: "Gestão · Detalhes do pedido",
      vitrineScreenMobile: "Loja · Versão mobile",
      vitrineScreenAdminAlt: "Painel administrativo da Vitrine, com receita simulada, indicadores e gráfico de vendas.",
      vitrineScreenStoreAlt: "Página inicial da Vitrine, com campanha de moda e apresentação da coleção Essenciais.",
      vitrineScreenProductAlt: "Detalhes da Camisa Linho Essencial na Vitrine, com foto oliva e opções de cor e tamanho.",
      vitrineScreenCheckoutAlt: "Checkout da Vitrine com dados fictícios de contato e entrega e resumo das peças escolhidas.",
      vitrineScreenOrderAlt: "Lista de pedidos da Vitrine com os detalhes de um pedido de exemplo abertos, incluindo peças, valores e status.",
      vitrineScreenMobileAlt: "Página inicial da Vitrine em uma tela de celular, com fotografia de campanha e apresentação da coleção.",
      vitrineShoppingTitle: "Regras de compra",
      vitrineShoppingText: "Carrinho por cor e tamanho, totais em centavos e validações de checkout. Alterações na seleção durante a revisão exigem nova conferência antes de confirmar o pedido.",
      vitrineCatalogTitle: "Gestão sincronizada",
      vitrineCatalogText: "Edições no painel atualizam a loja e o carrinho entre abas. A persistência usa Web Storage, com validação dos dados salvos e alternativa em memória quando o armazenamento falha.",
      vitrineOrdersTitle: "Histórico consistente",
      vitrineOrdersText: "Transições de status validadas e pedidos que preservam nomes e preços originais, mesmo após editar o catálogo. Indicadores e gráfico ajudam a acompanhar a operação simulada.",
      vitrineTestingTitle: "Testes automatizados",
      vitrineTestingText: "67 testes de catálogo, carrinho, checkout e pedidos, incluindo dados inválidos, armazenamento bloqueado e sincronização entre abas.",
      vitrineContribution: "Separei as regras de negócio da interface em módulos JavaScript, conectei loja e painel e tratei falhas de armazenamento. Validei os fluxos com testes automatizados e revisão no navegador, do desktop ao celular.",
      reservaCategory: "API REST · Backend",
      reservaTagline: "Cada recurso, no horário certo.",
      reservaSummary: "API de reservas de salas e equipamentos, com autenticação, permissões e proteção contra horários sobrepostos, inclusive em solicitações simultâneas.",
      reservaDiscoverLabel: "Conheça o projeto Reserva API",
      reservaStatus: "Demo local",
      reservaSupportingLabel: "Também no projeto",
      reservaTestingLabel: "Testes",
      reservaTestingSummary: "38 unitários e 50 cenários de integração aprovados localmente",
      reservaGalleryLabel: "Capturas da Reserva API",
      reservaDemoNote: "Capturas reais do Swagger, com consultas à demonstração local e dados fictícios.",
      reservaScreenOverview: "API · Documentação Swagger",
      reservaScreenResources: "Recursos · Filtros e paginação",
      reservaScreenAvailability: "Disponibilidade · Resposta da API",
      reservaScreenOverviewAlt: "Documentação Swagger da Reserva API, com endpoints de autenticação, recursos, disponibilidade e reservas.",
      reservaScreenResourcesAlt: "Resposta da Reserva API no Swagger, com a sala Horizonte encontrada pelo filtro SALA-01 e os dados de paginação.",
      reservaScreenAvailabilityAlt: "Resposta da Reserva API no Swagger, indicando um intervalo disponível para reservar uma sala, com início e fim em UTC.",
      reservaConcurrencyTitle: "Concorrência sob controle",
      reservaConcurrencyText: "Transações e uma restrição de exclusão no PostgreSQL impedem reservas confirmadas sobrepostas para o mesmo recurso, mesmo quando as solicitações chegam juntas.",
      reservaAccessTitle: "Acesso de cada pessoa",
      reservaAccessText: "Autenticação JWT e senhas com Argon2id. Usuários gerenciam as próprias reservas; administradores também mantêm os recursos e acessam todas as reservas.",
      reservaAvailabilityTitle: "Horários e histórico",
      reservaAvailabilityText: "Consulta de disponibilidade com fuso horário e intervalos adjacentes. Cancelar antes do início libera o horário e mantém a reserva no histórico.",
      reservaQualityTitle: "Qualidade verificável",
      reservaQualityText: "38 testes unitários e 50 cenários de integração com PostgreSQL aprovados localmente. Execução em Docker e workflow de CI para tipos, testes e builds.",
      reservaContribution: "Modelei recursos e reservas, implementei autenticação e permissões e protegi os horários no banco. Documentei os contratos no Swagger e preparei testes com PostgreSQL real e execução local em Docker.",
      backToPortfolio: "Voltar ao portfólio",
      headline: "Engenheiro de software na Angola Cables, com foco em aplicações corporativas e integração de sistemas.",
      portraitAlt: "Retrato ilustrado de Roberto Felix com blazer azul.",
      socialNavigation: "Redes sociais e contato",
      socialLinkedIn: "LinkedIn de Roberto Felix — abre em nova aba",
      socialGitHub: "GitHub de Roberto Felix — abre em nova aba",
      socialWhatsApp: "Conversar com Roberto Felix no WhatsApp — abre em nova aba",
      socialEmail: "Enviar e-mail para Roberto Felix",
      socialEmailName: "E-mail",
      bioWork: "Atuo do frontend ao backend, transformando necessidades do negócio em aplicações, APIs e integrações que apoiam o dia a dia das empresas.",
      bioApproach: "Valorizo código bem estruturado e soluções fáceis de manter. Trabalho com TypeScript, Python, Node.js, React, Angular e Laravel, da análise de requisitos à entrega.",
      bioEducation: "Curso Análise e Desenvolvimento de Sistemas na Universidade de Fortaleza (UNIFOR). Tenho interesse especial em arquitetura de software e no desenvolvimento de aplicações bem estruturadas.",
      experienceLabel: "Meu trabalho",
      experienceSince: "Desde",
      experienceSummary: "Desenvolvo aplicações completas e APIs, do frontend ao backend. Meu foco é escrever código bem estruturado e criar soluções fáceis de manter e evoluir.",
      experienceProfile: "Mais no LinkedIn",
      dateSeptember2026: "set. de 2026",
      dateAugust2025: "ago. de 2025",
      datePresent: "atual",
      angolaRole: "Engenheiro de software",
      angolaDescription: "Desenvolvo aplicações corporativas e integro sistemas que apoiam as operações da empresa. Trabalho em novas funcionalidades e melhorias de desempenho, segurança e experiência de uso.",
      rbsRole: "Desenvolvedor full stack",
      rbsDescription: "Desenvolvi e evoluí aplicações web corporativas, atuando no frontend e no backend. Trabalhei na integração de APIs e em melhorias de desempenho e experiência do usuário."
    },
    en: {
      pageTitle: "Roberto Felix — Software Engineer",
      metaDescription: "Roberto Felix, software engineer at Angola Cables. Full stack development, enterprise applications, APIs, and systems integration.",
      skipLink: "Skip to content",
      brandLabel: "Roberto Felix — home",
      navigationLabel: "Main navigation",
      footerNavigationLabel: "Contact",
      languageLabel: "Current language: English. Switch to Portuguese.",
      navHome: "Home",
      navAbout: "About",
      navProjects: "Projects",
      projectsPageTitle: "Projects — Roberto Felix",
      projectsMetaDescription: "Explore NexoDesk, Vitrine, and Reserva API, projects by Roberto Felix. Full stack applications, e-commerce, and a booking backend.",
      projectsNavigation: "Explore projects",
      projectsEyebrow: "From idea to solution",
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
      vitrineCategory: "Online store · Frontend",
      vitrineTagline: "From the first choice to the work behind the store.",
      vitrineSummary: "An e-commerce frontend with an admin dashboard, catalog, and demo checkout. State stays in sync across tabs, with business rules verified by 67 automated tests.",
      vitrineStackSummary: "Modular JavaScript · Web Storage · Testing with Node.js",
      vitrineTestingLabel: "Testing",
      vitrineTestingStack: "67 automated tests with Node.js (node:test)",
      vitrineDiscoverLabel: "Explore the Vitrine project",
      vitrineStatus: "Working demo",
      vitrineGalleryLabel: "Vitrine screenshots",
      vitrineDemoNote: "Actual screenshots of the demo, with fictional data and no real purchases or charges.",
      vitrineScreenAdmin: "Management · Overview",
      vitrineScreenStore: "Store · Essenciais collection",
      vitrineScreenProduct: "Product · Colors and sizes",
      vitrineScreenCheckout: "Checkout · Demo order",
      vitrineScreenOrder: "Management · Order details",
      vitrineScreenMobile: "Store · Mobile view",
      vitrineScreenAdminAlt: "Vitrine admin dashboard, with simulated revenue, metrics, and a sales chart.",
      vitrineScreenStoreAlt: "Vitrine homepage, featuring a fashion campaign and the Essenciais collection.",
      vitrineScreenProductAlt: "Vitrine product page for the Camisa Linho Essencial, with an olive shirt photo and color and size options.",
      vitrineScreenCheckoutAlt: "Vitrine checkout with fictional contact and delivery details and a summary of the selected items.",
      vitrineScreenOrderAlt: "Vitrine order list with a sample order open, showing items, amounts, and status.",
      vitrineScreenMobileAlt: "Vitrine homepage on a phone screen, with campaign photography and the collection introduction.",
      vitrineShoppingTitle: "Purchase rules",
      vitrineShoppingText: "A cart organized by color and size, totals calculated in cents, and checkout validation. Changes to the selection during review require another check before confirming the order.",
      vitrineCatalogTitle: "Synchronized management",
      vitrineCatalogText: "Dashboard edits update the store and cart across tabs. Web Storage persistence validates saved data and falls back to memory when storage fails.",
      vitrineOrdersTitle: "Consistent order history",
      vitrineOrdersText: "Validated status transitions and orders that preserve original names and prices, even after catalog edits. Metrics and a chart help track the simulated operation.",
      vitrineTestingTitle: "Automated tests",
      vitrineTestingText: "67 tests covering the catalog, cart, checkout, and orders, including invalid data, blocked storage, and synchronization across tabs.",
      vitrineContribution: "I separated business rules from the interface into JavaScript modules, connected the store and dashboard, and handled storage failures. I validated the flows with automated tests and browser checks, from desktop to mobile.",
      reservaCategory: "REST API · Backend",
      reservaTagline: "Every resource, at the right time.",
      reservaSummary: "A room and equipment booking API with authentication, permissions, and protection against overlapping bookings, including concurrent requests.",
      reservaDiscoverLabel: "Explore the Reserva API project",
      reservaStatus: "Local demo",
      reservaSupportingLabel: "Also in the project",
      reservaTestingLabel: "Testing",
      reservaTestingSummary: "38 unit tests and 50 integration scenarios passed locally",
      reservaGalleryLabel: "Reserva API screenshots",
      reservaDemoNote: "Actual Swagger screenshots showing queries against the local demo with fictional data.",
      reservaScreenOverview: "API · Swagger documentation",
      reservaScreenResources: "Resources · Filters and pagination",
      reservaScreenAvailability: "Availability · API response",
      reservaScreenOverviewAlt: "Reserva API Swagger documentation with authentication, resource, availability, and booking endpoints.",
      reservaScreenResourcesAlt: "Reserva API response in Swagger, showing the Horizonte room found using the SALA-01 filter and pagination data.",
      reservaScreenAvailabilityAlt: "Reserva API response in Swagger, showing an available room booking interval with start and end times in UTC.",
      reservaConcurrencyTitle: "Concurrency under control",
      reservaConcurrencyText: "Transactions and a PostgreSQL exclusion constraint prevent overlapping confirmed bookings for the same resource, even when requests arrive together.",
      reservaAccessTitle: "Access for each person",
      reservaAccessText: "JWT authentication and Argon2id password hashing. Users manage their own bookings; administrators also maintain resources and access all bookings.",
      reservaAvailabilityTitle: "Time slots and history",
      reservaAvailabilityText: "Availability checks with explicit timezones and adjacent intervals. Cancelling before the start releases the time slot and preserves the booking history.",
      reservaQualityTitle: "Verifiable quality",
      reservaQualityText: "38 unit tests and 50 PostgreSQL integration scenarios passed locally. Docker execution and a CI workflow for types, tests, and builds.",
      reservaContribution: "I modeled resources and bookings, implemented authentication and permissions, and protected time slots in the database. I documented the contracts in Swagger and prepared tests with real PostgreSQL and local Docker execution.",
      backToPortfolio: "Back to portfolio",
      headline: "Software engineer at Angola Cables, focused on enterprise applications and systems integration.",
      portraitAlt: "Illustrated portrait of Roberto Felix wearing a blue blazer.",
      socialNavigation: "Social profiles and contact",
      socialLinkedIn: "Roberto Felix on LinkedIn — opens in a new tab",
      socialGitHub: "Roberto Felix on GitHub — opens in a new tab",
      socialWhatsApp: "Chat with Roberto Felix on WhatsApp — opens in a new tab",
      socialEmail: "Email Roberto Felix",
      socialEmailName: "Email",
      bioWork: "I work across frontend and backend development, turning business needs into applications, APIs, and integrations that support day-to-day operations.",
      bioApproach: "I value well-structured code and maintainable solutions. I work with TypeScript, Python, Node.js, React, Angular, and Laravel, from requirements analysis through delivery.",
      bioEducation: "I'm studying Systems Analysis and Development at the University of Fortaleza (UNIFOR), with a particular interest in software architecture and building well-structured applications.",
      experienceLabel: "My work",
      experienceSince: "Since",
      experienceSummary: "I develop complete applications and APIs, from frontend to backend. I focus on writing well-structured code and building solutions that are easy to maintain and extend.",
      experienceProfile: "More on LinkedIn",
      dateSeptember2026: "Sep 2026",
      dateAugust2025: "Aug 2025",
      datePresent: "present",
      angolaRole: "Software Engineer",
      angolaDescription: "I develop enterprise applications and integrate systems that support the company's operations. I work on new features and improvements to performance, security, and usability.",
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

  const galleries = [...document.querySelectorAll("[data-gallery]")];
  const viewer = document.querySelector(".gallery-viewer");
  if (galleries.length && viewer && typeof viewer.showModal === "function") {
    const fullImage = viewer.querySelector("[data-gallery-full]");
    const viewerCaption = viewer.querySelector("[data-gallery-viewer-caption]");
    const viewerTitle = viewer.querySelector("[data-gallery-project-title]");
    let activeGallery = null;
    let opener = null;

    function updateImage(image, thumbnail) {
      const content = translations[switcher.dataset.language];
      const preview = thumbnail.querySelector("img");
      image.src = thumbnail.href;
      image.dataset.i18nAlt = thumbnail.dataset.alt;
      image.alt = content[thumbnail.dataset.alt];
      ["width", "height"].forEach(dimension => {
        const value = thumbnail.dataset[dimension] || preview?.getAttribute(dimension);
        if (value) image.setAttribute(dimension, value);
        else image.removeAttribute(dimension);
      });
    }

    function updateCaption(element, thumbnail) {
      element.dataset.i18n = thumbnail.dataset.caption;
      element.textContent = translations[switcher.dataset.language][thumbnail.dataset.caption];
    }

    function updateViewer() {
      const thumbnail = activeGallery.thumbnails[activeGallery.current];
      updateImage(fullImage, thumbnail);
      updateCaption(viewerCaption, thumbnail);
      if (viewerTitle) viewerTitle.textContent = activeGallery.element.dataset.galleryTitle;
    }

    function selectScreenshot(gallery, index) {
      gallery.current = (index + gallery.thumbnails.length) % gallery.thumbnails.length;
      const thumbnail = gallery.thumbnails[gallery.current];
      gallery.stage.href = thumbnail.href;
      updateImage(gallery.image, thumbnail);
      updateCaption(gallery.caption, thumbnail);
      gallery.thumbnails.forEach((element, position) => {
        if (position === gallery.current) element.setAttribute("aria-current", "true");
        else element.removeAttribute("aria-current");
      });
      if (activeGallery === gallery) updateViewer();
    }

    galleries.forEach(element => {
      const gallery = {
        element,
        thumbnails: [...element.querySelectorAll("[data-gallery-thumbnail]")],
        stage: element.querySelector("[data-gallery-open]"),
        image: element.querySelector("[data-gallery-image]"),
        caption: element.querySelector("[data-gallery-caption]"),
        current: 0
      };
      if (!gallery.thumbnails.length || !gallery.stage || !gallery.image || !gallery.caption) return;

      const selected = gallery.thumbnails.findIndex(thumbnail => thumbnail.getAttribute("aria-current") === "true");
      selectScreenshot(gallery, Math.max(0, selected));
      gallery.thumbnails.forEach((thumbnail, index) => {
        thumbnail.addEventListener("click", event => {
          if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          selectScreenshot(gallery, index);
        });
      });
      gallery.stage.addEventListener("click", event => {
        if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        activeGallery = gallery;
        opener = event.currentTarget;
        updateViewer();
        viewer.showModal();
        document.body.classList.add("viewer-open");
      });
    });
    viewer.querySelector("[data-gallery-close]").addEventListener("click", () => viewer.close());
    viewer.querySelector("[data-gallery-prev]").addEventListener("click", () => {
      if (activeGallery) selectScreenshot(activeGallery, activeGallery.current - 1);
    });
    viewer.querySelector("[data-gallery-next]").addEventListener("click", () => {
      if (activeGallery) selectScreenshot(activeGallery, activeGallery.current + 1);
    });
    viewer.addEventListener("keydown", event => {
      if (!activeGallery || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        selectScreenshot(activeGallery, activeGallery.current + (event.key === "ArrowRight" ? 1 : -1));
      }
    });
    viewer.addEventListener("click", event => {
      if (event.target !== viewer) return;
      const bounds = viewer.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) viewer.close();
    });
    viewer.addEventListener("close", () => {
      document.body.classList.remove("viewer-open");
      activeGallery = null;
      opener?.focus({ preventScroll: true });
      opener = null;
    });
  }
})();
