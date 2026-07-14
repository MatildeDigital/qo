# QO Caixilharia — site em 11ty + TinaCMS

Site estático gerado com [Eleventy (11ty)](https://www.11ty.dev/) e editável pelo cliente
através do [TinaCMS](https://tina.io/) (Tina Cloud). Todo o conteúdo — textos, cartões,
listas, FAQ, meta/SEO de cada página, blog, portfólio e produtos — é editável em `/admin`
sem tocar no código, mantendo o design intacto.

## Estrutura

```
src/
  _data/
    site.json          Conteúdo global: nav, rodapé, contactos, redes, FAQ, newsletter
    pages/*.json        Conteúdo estruturado de cada página (home, servicos, sobre, ...)
  _includes/
    layouts/            base.njk, post.njk, produto.njk
    partials/           nav, footer, contact, newsletter, faq, parceiros, destaque, social, head
  *.njk                 Páginas (permalinks .html preservados)
  posts/*.md            Blog (coleção)
  portfolio/*.md        Portfólio / obras (coleção)
  produtos/*.md         Produtos (coleção)
assets/                 Bootstrap, CSS compilado, JS, imagens (copiados tal-e-qual)
tina/config.ts          Schema do TinaCMS
```

Os ficheiros em `src/_data/**` são lidos automaticamente pelo 11ty **e** editados pelo Tina
— a mesma fonte, sem duplicação.

## Desenvolvimento

Requisitos: Node 20+.

```bash
npm install
```

- **Editar conteúdo localmente (Tina + 11ty):**
  ```bash
  npm run dev
  ```
  Abre o site em `http://localhost:8080/` e o editor em `http://localhost:8080/admin/`
  (modo local — grava diretamente nos ficheiros; não precisa de conta Tina Cloud).

- **Só gerar o site (sem CMS):**
  ```bash
  npm run eleventy          # build para _site/
  npm run eleventy:serve    # servidor de pré-visualização
  ```

## Publicação online + edição pelo cliente (Tina Cloud)

Para o cliente editar sozinho no site publicado:

1. **GitHub** — enviar o repositório para o GitHub:
   ```bash
   git add -A && git commit -m "Site em 11ty + TinaCMS"
   git branch -M main
   git remote add origin https://github.com/<utilizador>/<repo>.git
   git push -u origin main
   ```

2. **Tina Cloud** — em <https://app.tina.io>: criar um projeto ligado a este repositório
   GitHub. Copiar o **Client ID** e gerar um **Token** (read-only).

3. **Alojamento (Netlify recomendado)** — em <https://app.netlify.com>: "Add new site" →
   importar o repositório. O `netlify.toml` já define `command = npm run build` e
   `publish = _site`. Em **Site settings → Environment variables** adicionar:
   | Variável | Valor |
   |---|---|
   | `NEXT_PUBLIC_TINA_CLIENT_ID` | Client ID do Tina Cloud |
   | `TINA_TOKEN` | Token do Tina Cloud |
   | `GITHUB_BRANCH` | `main` |

   Alternativas de alojamento: Cloudflare Pages ou Vercel (mesmo comando e pasta).

4. **Editar** — o cliente acede a `https://<dominio>/admin/`, faz login (Tina Cloud) e edita.
   Cada alteração é gravada como commit no GitHub e o site reconstrói automaticamente.

> `npm run build` (usado no deploy) requer as variáveis do Tina Cloud. Localmente, para editar
> use `npm run dev` (modo local, sem credenciais).

## Notas

- Os formulários de contacto/newsletter mantêm o comportamento atual (o de Contactos usa o
  serviço de formulários exportado). Ligar a um backend próprio fica para um passo seguinte.
- Permalinks `.html` preservados; blog em `/blog/<slug>.html` e produtos em
  `/produtos/<slug>.html`. O `sitemap.xml` é gerado automaticamente.
