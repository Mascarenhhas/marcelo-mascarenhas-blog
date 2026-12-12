# Marcelo Mascarenhas — Blog

## Rodar localmente
```bash
npm install
npm run dev
```

## Criar um novo texto
Crie um arquivo `.mdx` dentro de `content/posts/`, por exemplo `content/posts/meu-texto.mdx`:

```mdx
---
title: "Título do texto"
date: "2026-12-12"
tag: "Contabilidade"
excerpt: "Resumo curto do texto."
spotifyId: "4eHbdreAnSOrDDsFfc4Fpm"
---

Seu texto em Markdown aqui.
```

## Publicar na Vercel
1. Suba esta pasta para um repositório no GitHub.
2. Em [vercel.com](https://vercel.com), importe o repositório e clique em **Deploy**.
