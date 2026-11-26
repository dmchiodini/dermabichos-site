# Dermabichos

Site institucional da **Dermabichos**, clínica de dermatologia e estética veterinária na Vila Olímpia, em São Paulo.
É uma landing page em Next.js com uma ideia central: mostrar de perto a pele do pet. Uma lupa interativa
amplia a pele do cão no hero, e o visitante alterna entre os dois exames da clínica, videotoscópio e luz de Wood.

![Hero do site no desktop, com a lupa interativa ampliando a pele do cão](docs/prints/desktop-hero.jpg)

## Destaques

- **Lupa interativa.** A textura de pele e pelos é desenhada em `canvas` por código, sem imagens, e recortada no formato do cão. Ela segue o mouse ou o dedo e passeia sozinha quando ninguém está interagindo.
- **Dois modos de exame.** O botão "Luz de Wood" troca a lupa para a fluorescência que revela fungos e muda a cor do hero junto.
- **Animações com GSAP e ScrollTrigger.** Título que entra letra por letra, paralaxe nas fotos, citação que acende palavra por palavra e uma faixa de serviços em rolagem contínua.
- **Formulário que vira mensagem de WhatsApp.** O visitante preenche nome, pet, espécie e assunto, e a conversa abre com o texto pronto, sem precisar de back-end.
- **Mobile pensado à parte.** Menu próprio, abas de serviços com setas e encaixe por aba, botões em largura total e atalhos flutuantes para WhatsApp e Instagram.
- **Acessibilidade.** Abas com navegação por teclado (`role="tab"`), rótulos ARIA e respeito a `prefers-reduced-motion`.

## Telas

### Desktop

| Sobre a clínica | Dra. Tamires |
| --- | --- |
| ![Seção Sobre a clínica](docs/prints/desktop-sobre.jpg) | ![Seção da Dra. Tamires](docs/prints/desktop-dra.jpg) |
| **Serviços** | **Contato** |
| ![Seção de serviços com abas](docs/prints/desktop-servicos.jpg) | ![Seção de contato com formulário](docs/prints/desktop-contato.jpg) |

### Mobile

| Hero | Menu | Serviços |
| --- | --- | --- |
| ![Hero no celular](docs/prints/mobile-hero.jpg) | ![Menu aberto no celular](docs/prints/mobile-menu.jpg) | ![Abas de serviços no celular](docs/prints/mobile-servicos.jpg) |

## SEO e descoberta

- Título e descrição com palavras-chave locais, Open Graph e Twitter Card, e imagem de compartilhamento gerada em `app/opengraph-image.tsx`.
- Dados estruturados schema.org (`VeterinaryCare` e a médica veterinária responsável) com endereço, telefones, horário de funcionamento e catálogo de serviços.
- `sitemap.xml` e `robots.txt` gerados pelo próprio Next.js, liberando também os robôs de IA (GPTBot, ClaudeBot, PerplexityBot e outros).
- `/llms.txt` com um resumo da clínica, dos serviços e do contato para assistentes de IA.

## Tecnologias

- [Next.js 16](https://nextjs.org) (App Router, páginas estáticas) e React 19
- TypeScript
- [GSAP](https://gsap.com) com ScrollTrigger
- CSS puro, sem framework de estilos
- Fonte Urbanist via `next/font`

## Estrutura

```
app/
  layout.tsx            metadados, fonte e dados estruturados
  page.tsx              monta as seções
  globals.css           todos os estilos
  opengraph-image.tsx   imagem de compartilhamento
  llms.txt/ robots.ts sitemap.ts
components/             uma seção por arquivo (Hero, Sobre, DraTamires, Servicos, Contato, Rodape...)
lib/
  interacoes.js         lupa, carrossel, abas, menu, animações e formulário
  site.ts               dados da clínica (nome, contato, endereço, redes)
  dados-estruturados.ts schema.org
```

## Rodando localmente

Requer Node.js 20 ou mais recente.

```bash
npm install
npm run dev     # http://localhost:3000
```
