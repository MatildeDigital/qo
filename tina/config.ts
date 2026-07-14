import { defineConfig } from "tinacms";
import type { TinaField } from "tinacms";

// Branch para o Tina Cloud (definido pelo ambiente de deploy)
const branch =
  process.env.GITHUB_BRANCH ||
  process.env.VERCEL_GIT_COMMIT_REF ||
  process.env.HEAD ||
  process.env.CF_PAGES_BRANCH ||
  "main";

// Páginas fixas: não permitir criar/apagar
const singleton = { ui: { allowedActions: { create: false, delete: false } } };

// Grupo de campos SEO reutilizável em todas as páginas
const seo: TinaField = {
  type: "object",
  name: "seo",
  label: "SEO / Meta",
  fields: [
    { type: "string", name: "title", label: "Título (title)" },
    {
      type: "string",
      name: "description",
      label: "Descrição (meta description)",
      ui: { component: "textarea" },
    },
    { type: "string", name: "canonical", label: "URL canónica" },
    { type: "string", name: "keywords", label: "Keywords" },
    { type: "image", name: "ogImage", label: "Imagem de partilha (OG)" },
    { type: "string", name: "twitterTitle", label: "Twitter title" },
    {
      type: "string",
      name: "twitterDescription",
      label: "Twitter description",
      ui: { component: "textarea" },
    },
  ],
};

// Campos de link (label + href)
const linkFields: TinaField[] = [
  { type: "string", name: "label", label: "Texto" },
  { type: "string", name: "href", label: "Ligação" },
];

// Hero com título + destaque + ação única
const heroSimples: TinaField = {
  type: "object",
  name: "hero",
  label: "Hero",
  fields: [
    { type: "string", name: "title", label: "Título" },
    { type: "string", name: "titleAccent", label: "Título (destaque)" },
    { type: "string", name: "text", label: "Texto", ui: { component: "textarea" } },
    {
      type: "object",
      name: "action",
      label: "Botão",
      fields: linkFields,
    },
  ],
};

// Bloco de parceiros/marcas
const parceiros: TinaField = {
  type: "object",
  name: "parceiros",
  label: "Parceiros / Marcas",
  fields: [
    { type: "string", name: "title", label: "Título" },
    { type: "string", name: "text", label: "Texto", ui: { component: "textarea" } },
    {
      type: "object",
      name: "logos",
      label: "Logótipos",
      list: true,
      ui: { itemProps: (i: any) => ({ label: i?.nome || "Parceiro" }) },
      fields: [
        { type: "string", name: "nome", label: "Nome" },
        { type: "image", name: "logo", label: "Logótipo" },
      ],
    },
  ],
};

// Projeto em destaque (portfólio)
const destaqueFields: TinaField[] = [
  { type: "string", name: "eyebrow", label: "Etiqueta" },
  { type: "string", name: "titulo", label: "Título" },
  { type: "image", name: "imagem", label: "Imagem de fundo" },
  {
    type: "object",
    name: "itens",
    label: "Detalhes (acordeão)",
    list: true,
    ui: { itemProps: (i: any) => ({ label: i?.titulo }) },
    fields: [
      { type: "string", name: "titulo", label: "Título" },
      { type: "string", name: "texto", label: "Texto", ui: { component: "textarea" } },
      { type: "boolean", name: "aberto", label: "Aberto por defeito" },
    ],
  },
  {
    type: "object",
    name: "galeria",
    label: "Galeria",
    list: true,
    fields: [
      { type: "image", name: "src", label: "Imagem" },
      { type: "string", name: "alt", label: "Texto alternativo" },
    ],
  },
];

export default defineConfig({
  branch,
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID || process.env.TINA_CLIENT_ID || "",
  token: process.env.TINA_TOKEN || "",
  build: {
    outputFolder: "admin",
    publicFolder: ".",
  },
  media: {
    tina: {
      mediaRoot: "assets/img",
      publicFolder: ".",
    },
  },
  schema: {
    collections: [
      // ------- DEFINIÇÕES DO SITE -------
      {
        name: "site",
        label: "Definições do site",
        path: "src/_data",
        format: "json",
        match: { include: "site" },
        ...singleton,
        fields: [
          { type: "string", name: "nome", label: "Nome do site" },
          { type: "string", name: "url", label: "URL base" },
          { type: "string", name: "lang", label: "Idioma" },
          {
            type: "object",
            name: "brand",
            label: "Marca",
            fields: [
              { type: "image", name: "logo", label: "Logótipo" },
              { type: "number", name: "logoWidth", label: "Largura" },
              { type: "number", name: "logoHeight", label: "Altura" },
              { type: "string", name: "alt", label: "Texto alternativo" },
            ],
          },
          {
            type: "object",
            name: "nav",
            label: "Menu de navegação",
            list: true,
            ui: { itemProps: (i: any) => ({ label: i?.label }) },
            fields: linkFields,
          },
          {
            type: "object",
            name: "cta",
            label: "Botão de destaque (nav)",
            fields: linkFields,
          },
          {
            type: "object",
            name: "social",
            label: "Redes sociais",
            list: true,
            ui: { itemProps: (i: any) => ({ label: i?.label }) },
            fields: [
              {
                type: "string",
                name: "network",
                label: "Rede",
                options: ["facebook", "instagram", "pinterest", "youtube", "linkedin"],
              },
              { type: "string", name: "href", label: "Ligação" },
              { type: "string", name: "label", label: "Etiqueta (aria-label)" },
            ],
          },
          {
            type: "object",
            name: "contactos",
            label: "Contactos",
            fields: [
              { type: "string", name: "morada", label: "Morada" },
              { type: "string", name: "mapsUrl", label: "Ligação Google Maps" },
              { type: "string", name: "telefone", label: "Telefone (visível)" },
              { type: "string", name: "telefoneRaw", label: "Telefone (tel:)" },
              { type: "string", name: "email", label: "Email" },
            ],
          },
          {
            type: "object",
            name: "footer",
            label: "Rodapé",
            fields: [
              { type: "string", name: "lead", label: "Frase principal", ui: { component: "textarea" } },
              { type: "string", name: "text", label: "Texto", ui: { component: "textarea" } },
              {
                type: "object",
                name: "colunas",
                label: "Colunas de links",
                list: true,
                ui: { itemProps: (i: any) => ({ label: i?.titulo }) },
                fields: [
                  { type: "string", name: "titulo", label: "Título" },
                  {
                    type: "object",
                    name: "links",
                    label: "Links",
                    list: true,
                    ui: { itemProps: (i: any) => ({ label: i?.label }) },
                    fields: linkFields,
                  },
                ],
              },
              { type: "string", name: "copyright", label: "Copyright" },
            ],
          },
          {
            type: "object",
            name: "contactSection",
            label: "Secção de contacto (título/texto)",
            fields: [
              { type: "string", name: "title", label: "Título" },
              { type: "string", name: "text", label: "Texto", ui: { component: "textarea" } },
            ],
          },
          {
            type: "object",
            name: "newsletter",
            label: "Newsletter (título/texto)",
            fields: [
              { type: "string", name: "title", label: "Título" },
              { type: "string", name: "text", label: "Texto", ui: { component: "textarea" } },
            ],
          },
          {
            type: "object",
            name: "faq",
            label: "Perguntas frequentes",
            fields: [
              { type: "string", name: "title", label: "Título" },
              { type: "string", name: "text", label: "Texto", ui: { component: "textarea" } },
              {
                type: "object",
                name: "items",
                label: "Perguntas",
                list: true,
                ui: { itemProps: (i: any) => ({ label: i?.pergunta }) },
                fields: [
                  { type: "string", name: "pergunta", label: "Pergunta" },
                  { type: "string", name: "resposta", label: "Resposta", ui: { component: "textarea" } },
                ],
              },
            ],
          },
        ],
      },

      // ------- HOME -------
      {
        name: "home",
        label: "Página Inicial",
        path: "src/_data/pages",
        format: "json",
        match: { include: "home" },
        ...singleton,
        fields: [
          seo,
          {
            type: "object",
            name: "hero",
            label: "Hero",
            fields: [
              { type: "string", name: "title", label: "Título" },
              { type: "string", name: "titleAccent", label: "Título (destaque)" },
              { type: "string", name: "text", label: "Texto", ui: { component: "textarea" } },
              {
                type: "object",
                name: "actions",
                label: "Botões",
                list: true,
                ui: { itemProps: (i: any) => ({ label: i?.label }) },
                fields: [
                  ...linkFields,
                  { type: "string", name: "style", label: "Estilo", options: ["cta", "green"] },
                ],
              },
            ],
          },
          {
            type: "object",
            name: "produtos",
            label: "Secção Produtos",
            fields: [
              { type: "string", name: "title", label: "Título" },
              { type: "string", name: "text", label: "Texto", ui: { component: "textarea" } },
              { type: "string", name: "features", label: "Lista de características", list: true },
              {
                type: "object",
                name: "cards",
                label: "Cartões",
                list: true,
                ui: { itemProps: (i: any) => ({ label: i?.title }) },
                fields: [
                  { type: "string", name: "title", label: "Título" },
                  { type: "string", name: "foot", label: "Rodapé" },
                ],
              },
            ],
          },
          parceiros,
          {
            type: "object",
            name: "destaque",
            label: "Projeto em destaque",
            fields: destaqueFields,
          },
          {
            type: "object",
            name: "confianca",
            label: "Secção Confiança",
            fields: [
              { type: "string", name: "title", label: "Título" },
              { type: "string", name: "text", label: "Texto", ui: { component: "textarea" } },
              {
                type: "object",
                name: "cards",
                label: "Cartões",
                list: true,
                ui: { itemProps: (i: any) => ({ label: i?.title }) },
                fields: [{ type: "string", name: "title", label: "Título" }],
              },
            ],
          },
        ],
      },

      // ------- PRODUTOS (página soluções) -------
      {
        name: "solucoes",
        label: "Página Produtos",
        path: "src/_data/pages",
        format: "json",
        match: { include: "solucoes" },
        ...singleton,
        fields: [
          seo,
          heroSimples,
          {
            type: "object",
            name: "produtos",
            label: "Grelha de produtos",
            fields: [
              { type: "string", name: "title", label: "Título" },
              { type: "string", name: "text", label: "Texto", ui: { component: "textarea" } },
              {
                type: "object",
                name: "categorias",
                label: "Categorias (filtro)",
                list: true,
                ui: { itemProps: (i: any) => ({ label: i?.label }) },
                fields: [
                  { type: "string", name: "value", label: "Valor" },
                  { type: "string", name: "label", label: "Etiqueta" },
                ],
              },
              {
                type: "object",
                name: "itens",
                label: "Produtos",
                list: true,
                ui: { itemProps: (i: any) => ({ label: i?.nome }) },
                fields: [
                  { type: "string", name: "nome", label: "Nome" },
                  { type: "string", name: "categoria", label: "Categoria (valor)" },
                  { type: "image", name: "imagem", label: "Imagem" },
                  { type: "string", name: "alt", label: "Texto alternativo" },
                ],
              },
              { type: "string", name: "semResultados", label: "Mensagem sem resultados" },
              { type: "object", name: "cta", label: "Botão final", fields: linkFields },
            ],
          },
          {
            type: "object",
            name: "destaque",
            label: "Projeto em destaque",
            fields: destaqueFields,
          },
        ],
      },

      // ------- SERVIÇOS -------
      {
        name: "servicos",
        label: "Página Serviços",
        path: "src/_data/pages",
        format: "json",
        match: { include: "servicos" },
        ...singleton,
        fields: [
          seo,
          heroSimples,
          {
            type: "object",
            name: "servicos",
            label: "Secção Serviços",
            fields: [
              { type: "string", name: "title", label: "Título" },
              { type: "string", name: "text", label: "Texto", ui: { component: "textarea" } },
              {
                type: "object",
                name: "cards",
                label: "Serviços",
                list: true,
                ui: { itemProps: (i: any) => ({ label: i?.label }) },
                fields: [
                  { type: "string", name: "label", label: "Nome" },
                  { type: "string", name: "texto", label: "Descrição", ui: { component: "textarea" } },
                ],
              },
              { type: "object", name: "cta", label: "Botão", fields: linkFields },
            ],
          },
          parceiros,
        ],
      },

      // ------- SOBRE -------
      {
        name: "sobre",
        label: "Página Sobre",
        path: "src/_data/pages",
        format: "json",
        match: { include: "sobre" },
        ...singleton,
        fields: [
          seo,
          heroSimples,
          {
            type: "object",
            name: "intro",
            label: "Secção de introdução",
            fields: [
              { type: "string", name: "title", label: "Título" },
              { type: "string", name: "text", label: "Texto", ui: { component: "textarea" } },
              { type: "string", name: "features", label: "Lista de características", list: true },
              {
                type: "object",
                name: "cards",
                label: "Cartões",
                list: true,
                ui: { itemProps: (i: any) => ({ label: i?.title }) },
                fields: [
                  { type: "string", name: "title", label: "Título" },
                  { type: "string", name: "foot", label: "Rodapé" },
                ],
              },
            ],
          },
          parceiros,
        ],
      },

      // ------- CONTACTO -------
      {
        name: "contato",
        label: "Página Contactos",
        path: "src/_data/pages",
        format: "json",
        match: { include: "contato" },
        ...singleton,
        fields: [
          seo,
          { type: "string", name: "recipient", label: "ID do destinatário do formulário" },
          {
            type: "object",
            name: "processo",
            label: "Como trabalhamos",
            fields: [
              { type: "string", name: "title", label: "Título" },
              { type: "string", name: "text", label: "Texto", ui: { component: "textarea" } },
              { type: "string", name: "features", label: "Lista de características", list: true },
              {
                type: "object",
                name: "cards",
                label: "Cartões",
                list: true,
                ui: { itemProps: (i: any) => ({ label: i?.title }) },
                fields: [
                  { type: "string", name: "title", label: "Título" },
                  { type: "string", name: "foot", label: "Rodapé" },
                ],
              },
            ],
          },
        ],
      },

      // ------- CATÁLOGOS -------
      {
        name: "catalogos",
        label: "Página Catálogos",
        path: "src/_data/pages",
        format: "json",
        match: { include: "catalogos" },
        ...singleton,
        fields: [
          seo,
          heroSimples,
          {
            type: "object",
            name: "catalogos",
            label: "Secção Catálogos",
            fields: [
              { type: "string", name: "title", label: "Título" },
              { type: "string", name: "text", label: "Texto", ui: { component: "textarea" } },
              { type: "string", name: "categorias", label: "Categorias (filtro)", list: true },
              {
                type: "object",
                name: "itens",
                label: "Catálogos",
                list: true,
                ui: { itemProps: (i: any) => ({ label: i?.nome }) },
                fields: [
                  { type: "string", name: "nome", label: "Nome" },
                  { type: "image", name: "imagem", label: "Imagem" },
                  { type: "string", name: "alt", label: "Texto alternativo" },
                  { type: "boolean", name: "ativo", label: "Destacado" },
                ],
              },
              { type: "object", name: "cta", label: "Botão final", fields: linkFields },
            ],
          },
        ],
      },

      // ------- PRIVACIDADE -------
      {
        name: "privacidade",
        label: "Política de Privacidade",
        path: "src/_data/pages",
        format: "json",
        match: { include: "privacidade" },
        ...singleton,
        fields: [
          seo,
          { type: "string", name: "titulo", label: "Título" },
          { type: "string", name: "nota", label: "Nota", ui: { component: "textarea" } },
          {
            type: "object",
            name: "secoes",
            label: "Secções",
            list: true,
            ui: { itemProps: (i: any) => ({ label: i?.titulo }) },
            fields: [
              { type: "string", name: "titulo", label: "Título" },
              { type: "string", name: "texto", label: "Texto", ui: { component: "textarea" } },
            ],
          },
        ],
      },

      // ------- PÁGINA BLOG (listagem) -------
      {
        name: "blogPage",
        label: "Página Blog (cabeçalho)",
        path: "src/_data/pages",
        format: "json",
        match: { include: "blog" },
        ...singleton,
        fields: [
          seo,
          { type: "string", name: "eyebrow", label: "Etiqueta" },
          { type: "string", name: "title", label: "Título" },
          { type: "string", name: "categorias", label: "Categorias (filtro)", list: true },
        ],
      },

      // ------- PÁGINA PORTFÓLIO (SEO) -------
      {
        name: "portfolioPage",
        label: "Página Portfólio (SEO)",
        path: "src/_data/pages",
        format: "json",
        match: { include: "portfolio" },
        ...singleton,
        fields: [seo],
      },

      // ------- BLOG (posts) -------
      {
        name: "post",
        label: "Blog — Artigos",
        path: "src/posts",
        format: "md",
        match: { exclude: "posts" },
        defaultItem: () => ({ data: new Date().toISOString() }),
        fields: [
          { type: "string", name: "title", label: "Título", isTitle: true, required: true },
          {
            type: "string",
            name: "categoria",
            label: "Categoria",
            options: ["Guias", "Eficiência", "Manutenção", "Conforto"],
          },
          { type: "datetime", name: "data", label: "Data" },
          { type: "string", name: "excerpt", label: "Resumo", ui: { component: "textarea" } },
          { type: "image", name: "imagem", label: "Imagem" },
          seo,
          { type: "rich-text", name: "body", label: "Conteúdo", isBody: true },
        ],
      },

      // ------- PORTFÓLIO (obras) -------
      {
        name: "obra",
        label: "Portfólio — Obras",
        path: "src/portfolio",
        format: "md",
        match: { exclude: "portfolio" },
        fields: [
          { type: "string", name: "titulo", label: "Título", isTitle: true, required: true },
          { type: "number", name: "ordem", label: "Ordem" },
          { type: "string", name: "eyebrow", label: "Etiqueta" },
          { type: "image", name: "imagem", label: "Imagem de fundo" },
          {
            type: "object",
            name: "itens",
            label: "Detalhes (acordeão)",
            list: true,
            ui: { itemProps: (i: any) => ({ label: i?.titulo }) },
            fields: [
              { type: "string", name: "titulo", label: "Título" },
              { type: "string", name: "texto", label: "Texto", ui: { component: "textarea" } },
              { type: "boolean", name: "aberto", label: "Aberto por defeito" },
            ],
          },
          {
            type: "object",
            name: "galeria",
            label: "Galeria",
            list: true,
            fields: [
              { type: "image", name: "src", label: "Imagem" },
              { type: "string", name: "alt", label: "Texto alternativo" },
            ],
          },
        ],
      },

      // ------- PRODUTOS -------
      {
        name: "produto",
        label: "Produtos",
        path: "src/produtos",
        format: "md",
        match: { exclude: "produtos" },
        fields: [
          { type: "string", name: "title", label: "Nome", isTitle: true, required: true },
          { type: "string", name: "tipo", label: "Tipo", options: ["PVC", "Alumínio"] },
          {
            type: "object",
            name: "hero",
            label: "Hero",
            fields: [
              { type: "string", name: "title", label: "Título" },
              { type: "string", name: "titleAccent", label: "Título (destaque)" },
              { type: "string", name: "text", label: "Texto", ui: { component: "textarea" } },
            ],
          },
          {
            type: "object",
            name: "descricao",
            label: "Descrição",
            fields: [
              { type: "string", name: "title", label: "Título" },
              { type: "string", name: "text", label: "Texto", ui: { component: "textarea" } },
              { type: "image", name: "imagem", label: "Imagem" },
              { type: "string", name: "features", label: "Características", list: true },
            ],
          },
          { type: "string", name: "caracteristicas", label: "Etiquetas de características", list: true },
          seo,
        ],
      },
    ],
  },
});
