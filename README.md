# fabio-silverio

Portfólio do Fabio Silverio. Vite + React + Motion.

Design: Juice (`src/juice.css`, mantido como veio). Ajustes e o que o design não cobre ficam em `src/styles.css`.

- Sidebar fixa no PC. Numa página de trabalho, rolando, o avatar vira seta de voltar e a navegação some (volta ao passar o mouse).
- No celular a sidebar é uma gaveta: deslize para a direita para abrir, para a esquerda para fechar (o botão de menu também abre).
- Home com habilidades passando e assistente local (sem API) em `src/lib/bot.ts`.

Conteúdo: `src/data/works.json` (trabalhos, mídia em `public/midia/`) e `src/data/profile.ts`.

```bash
npm install
npm run dev
npm run build
```
