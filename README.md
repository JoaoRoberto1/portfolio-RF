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
- Azul `#002846` da [Felix Technology](https://www.felixtechnology.com.br/),
  definido em `--brand`, no início de `styles.css`.
- Seção "Meu trabalho / Desde 2024." com resumo profissional, link para o LinkedIn
  e as experiências na Angola Cables e na RBS Technology,
  incluindo logos em creme sobre azul com aspecto de tinta sobre papel.
  As superfícies claras continuam creme.
- Rodapé com paisagem litorânea em azul, incluindo dunas, mar e farol,
  acompanhado do nome de Roberto Felix e do link para o LinkedIn.
- Chamada do NexoDesk na página inicial e página `projetos.html`, com descrição,
  tecnologias, funcionalidades e link para o repositório.
- Galeria com cinco capturas reais do NexoDesk: painel claro e escuro, detalhe
  de atendimento, central pública e versão mobile. Os dados exibidos são fictícios.
  As miniaturas alternam a imagem; a ampliação permite navegar pelos botões ou
  pelas setas do teclado e fechar com Escape. Textos e legendas acompanham PT/EN.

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

Para uma prévia local opcional, execute `python -m http.server 5500 --bind 127.0.0.1`
na raiz e abra `http://127.0.0.1:5500/projetos.html`.

## Próximas entregas

1. Construir as demais seções, uma por vez,
   conforme o conteúdo disponível.
2. Revisar o conjunto e preparar a publicação.

A cada entrega: apresentar a prévia, ajustar com o usuário e aguardar antes de
avançar. O fluxo de commits e pushes, sempre mediante pedido explícito do usuário,
está registrado em [AGENTS.md](./AGENTS.md).
