# Portfólio de Roberto Felix

Portfólio construído em pequenas etapas, com revisão visual entre as entregas.

## Abrir a primeira versão

Abra `index.html` no navegador. Esta etapa usa apenas HTML, CSS, JavaScript e arquivos locais;
não precisa instalar dependências nem executar um build.

## Estado atual

- Cabeçalho com o símbolo da Felix Technology, sem o nome da empresa.
- Seletor PT/EN com tradução dos textos, datas e informações de acessibilidade.
  Cada clique em qualquer parte do seletor alterna o idioma. A escolha é salva
  no navegador; português é o idioma inicial.
  O indicador azul desliza com efeito elástico e respeita a preferência por movimento reduzido.
- Fundo com textura discreta e tipografia Newsreader / Instrument Sans.
- Apresentação em duas colunas no desktop e uma coluna no celular.
- Nome, área de atuação e apresentação de Roberto Felix.
- Ilustração de Roberto Felix com textura de guache e fundo transparente.
- Arco de contato ao lado do retrato, com LinkedIn, GitHub, WhatsApp e e-mail,
  ícones em SVG, rótulos em PT/EN e navegação por teclado. Os links externos
  abrem em nova aba; o e-mail abre o aplicativo de correio configurado.
- Azul `#002846` da [Felix Technology](https://www.felixtechnology.com.br/),
  definido em `--brand`, no início de `styles.css`.
- Seção "Meu trabalho / Desde 2024." com resumo profissional, link para o LinkedIn
  e as experiências na Angola Cables e na RBS Technology,
  incluindo logos em creme sobre azul com aspecto de tinta sobre papel.
  As superfícies claras continuam creme.
- Rodapé com paisagem litorânea em azul, incluindo dunas, mar e farol,
  acompanhado do nome de Roberto Felix e do link para o LinkedIn.
- Chamadas do NexoDesk, da Vitrine e da Reserva API na página inicial e página `projetos.html`, com descrição,
  tecnologias, funcionalidades e link para o repositório.
- Galeria com cinco capturas reais do NexoDesk: painel claro e escuro, detalhe
  de atendimento, central pública e versão mobile. Os dados exibidos são fictícios.
  As miniaturas alternam a imagem; a ampliação permite navegar pelos botões ou
  pelas setas do teclado e fechar com Escape. Textos e legendas acompanham PT/EN.
- Galeria da Vitrine com seis capturas reais: visão geral do painel, loja,
  detalhe de produto, checkout, gestão de pedido e loja no celular. A apresentação
  inclui funcionalidades, tecnologias, contribuição e link para o repositório.
  Os dados e as compras mostrados são demonstrativos.
- Cada projeto mantém sua seleção de imagens. O visor ampliado identifica o projeto,
  respeita as dimensões de cada captura e devolve o foco ao fechar.
- Apresentação da Reserva API como projeto backend, com três capturas reais do
  Swagger, stack, regras de reserva, autenticação, testes e link para o repositório.
  Os textos, as legendas e as informações de acessibilidade acompanham PT/EN.

O símbolo do cabeçalho está em `assets/felix-symbol-blue.png`; o favicon está
em `assets/favicon.png`. Ambos vêm do site da Felix Technology, conforme solicitado.
O retrato em `assets/roberto-felix-portrait.png` foi gerado a partir da foto
fornecida por Roberto e aprovado pelo usuário.
A paisagem em `assets/footer-coast.png` foi criada para este portfólio e aprovada
pelo usuário.
As fontes vêm do Google Fonts e suas licenças estão em `assets/fonts/`.
Os textos, a logo e a ilustração pessoal da referência não foram incorporados.

## Idiomas

As traduções ficam no objeto `translations` em `script.js`. Ao editar um texto,
atualize as versões `pt` e `en` e o conteúdo inicial em português no `index.html`.
Para os projetos, atualize também o conteúdo inicial em `projetos.html`.
Os atributos `data-i18n` ligam cada elemento à sua tradução. Sem JavaScript,
o conteúdo permanece disponível em português e o seletor fica oculto.

## Projetos e capturas

A apresentação dos projetos usa `projetos.html` e `projects.css`, compartilhando
as fontes, as cores e o seletor de idioma da página inicial. Os textos traduzidos
e o comportamento da galeria ficam em `script.js`.

As capturas em `assets/projects/nexodesk/` foram feitas no NexoDesk local, com
cenários de demonstração, e otimizadas em WebP. Não dependem de um servidor do
NexoDesk para serem exibidas. As cinco imagens somam aproximadamente 597 KB.
Sem JavaScript, os links continuam abrindo as imagens originais.

As seis capturas em `assets/projects/vitrine/` foram feitas na aplicação local
em um navegador isolado, com pedidos e dados fictícios. São cinco telas de
1600 × 1000 pixels e uma de 390 × 844 pixels, otimizadas em WebP. Juntas somam
aproximadamente 480 KB e também funcionam sem o servidor da Vitrine.

A Vitrine aparece em `projetos.html#vitrine`, com textos e informações de
acessibilidade em português e inglês. A apresentação identifica o projeto como
demonstração frontend, com persistência local e checkout simulado.
Os destaques técnicos incluem JavaScript em ES Modules, Web Storage,
sincronização entre abas e 67 testes automatizados com `node:test`. Node.js
aparece como ferramenta de testes; não é apresentado como backend da loja.

A inclusão foi conferida no Chromium em português e inglês, de 320 a 1920 pixels.
Foram verificados links, carregamento das imagens, galerias independentes,
ampliação, navegação por teclado, retorno do foco, idioma persistido e acesso às
imagens sem JavaScript, sem erros de JavaScript ou requisições com falha.

A Reserva API aparece em `projetos.html#reserva-api`. Suas capturas em
`assets/projects/reserva-api/` foram copiadas de `reserva-api/docs/images/`, sem
alterar as imagens: visão geral do Swagger, resposta da consulta de recursos e
resposta da consulta de disponibilidade. Os três arquivos WebP somam aproximadamente
287 KB. São capturas da execução local, com dados de demonstração, e não exigem
que a API ou o Docker estejam rodando para serem vistas no portfólio.

A apresentação destaca NestJS, TypeScript, PostgreSQL, Prisma, Docker,
autenticação JWT, documentação OpenAPI e a configuração de GitHub Actions.
As evidências de teste são 38 testes unitários e 50 cenários de integração
aprovados localmente. A capa enquadra o topo do Swagger; a galeria e a ampliação
preservam a captura inteira. O acesso ao código aponta para o repositório,
sem exigir uma demonstração hospedada.

A inclusão da Reserva API foi conferida no Chromium em PT/EN, de 320 a 1440
pixels: imagens e dimensões, galerias independentes dos três projetos, ampliação,
navegação por teclado, retorno do foco, idioma persistido e acesso sem JavaScript.
Não foram observados erros no navegador, requisições com falha ou rolagem horizontal.

Para uma prévia local opcional, execute `python -m http.server 5500 --bind 127.0.0.1`
na raiz e abra `http://127.0.0.1:5500/projetos.html`.

## Próximas entregas

1. Construir as demais seções, uma por vez,
   conforme o conteúdo disponível.
2. Revisar o conjunto localmente. Os projetos são apresentados por capturas e
   repositórios, sem hospedagem ou deploy.

A cada entrega: apresentar a prévia, ajustar com o usuário e aguardar antes de
avançar. O fluxo de commits e pushes, sempre mediante pedido explícito do usuário,
está registrado em [AGENTS.md](./AGENTS.md).
