# Site Dermabichos (Next.js)

Landing page da Dermabichos migrada do arquivo `dermabichos-novo-layout2.html` para Next.js 16.
O visual e as interações são os mesmos do HTML original.

## Como rodar

Precisa do [Node.js](https://nodejs.org) 20 ou mais novo.

```bash
npm install      # só na primeira vez
npm run dev      # abre em http://localhost:3000
npm run build    # gera a versão de produção
npm start        # roda a versão de produção
```

## Onde mexer

| O que | Arquivo |
| --- | --- |
| Título, descrição, telefone, endereço, redes, URL do site | `lib/site.ts` |
| Textos e imagens de cada seção | `components/*.tsx` (Hero, Sobre, DraTamires, Servicos, Contato, Rodape) |
| Estilos | `app/globals.css` |
| Lupa, carrossel, abas, animações e formulário do WhatsApp | `lib/interacoes.js` |
| Texto para IAs (ChatGPT, Claude, Perplexity, Gemini) | `app/llms.txt/route.ts` |
| Imagem de compartilhamento (WhatsApp, redes) | `app/opengraph-image.tsx` |
| Ícone da aba | `app/icon.svg` |

As fotos ainda vêm do site atual (`dermabichos.com.br/wp-content/...`). Para trocar, coloque as novas
em `public/img/` e troque o `src` no componente, por exemplo `src="/img/recepcao.webp"`.

## SEO já configurado

- **Título e descrição** com palavras-chave locais (Vila Olímpia, São Paulo), Open Graph e Twitter Card.
- **Dados estruturados** (schema.org `VeterinaryCare` + Dra. Tamires) para o Google mostrar a clínica com endereço e telefone.
- **`/sitemap.xml`** gerado automaticamente.
- **`/robots.txt`** liberando Google e os robôs de IA (GPTBot, ClaudeBot, PerplexityBot, Google-Extended e outros).
- **`/llms.txt`** com o resumo da clínica, serviços e contato para assistentes de IA.
- URL canônica `https://dermabichos.com.br`. Para outro domínio, defina `NEXT_PUBLIC_SITE_URL` no ambiente.

## Depois de publicar

1. Cadastre o site no [Google Search Console](https://search.google.com/search-console) e envie `https://dermabichos.com.br/sitemap.xml`.
2. Faça o mesmo no [Bing Webmaster Tools](https://www.bing.com/webmasters) (o Bing alimenta o ChatGPT e o Copilot).
3. Mantenha o Perfil da Empresa no Google com o mesmo endereço e telefone do site.
