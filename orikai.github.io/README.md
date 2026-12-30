# Orikai Studio — Landing Page

Estático, sem framework. Para publicar no GitHub Pages como user site, este
diretório (ou seus conteúdo) vai para a raiz de `orikaistudio.github.io`.

## Estrutura

```
index.html                       →  /
jogos/abolivion/index.html       →  /jogos/abolivion/
jogos/hurricane-forest/index.html→  /jogos/hurricane-forest/
jogos/the-new-era-of-war/index.html → /jogos/the-new-era-of-war/
assets/css/main.css
assets/js/main.js
assets/fonts/Jacquard12.ttf, PixelifySans.ttf   (SIL OFL)
assets/img/hf-preview-lumberjack.png
robots.txt, sitemap.xml
```

## Como publicar no GitHub Pages

1. Crie o repositório `orikaistudio.github.io` (ou `TangariK.github.io` —
   user site) na sua conta GitHub.
2. Envie **o conteúdo desta pasta** para a raiz do repositório:
   ```bash
   cd orikai.github.io
   git init
   git add .
   git commit -m "Orikai Studio — landing page v1"
   git remote add origin https://github.com/SIRDRONID(orikaistudio)/orikaistudio.github.io.git
   git push -u origin main
   ```
3. No repositório: **Settings → Pages → Source: Deploy from a branch →
   main / (root) → Publish.**
4. O site aparece em `https://orikaistudio.github.io` em ~2–5 minutos.

> ⚠️ Os links usam caminho **absoluto** (`/assets/...`, `/jogos/...`),
> que só funciona se o site for o **user site** na raiz do domínio.
> Se hospedar como project site (ex.: `orikaistudio.github.io/nome-do-repo`),
> troque para caminho relativo (`../assets/...`).

## Personalizar

- **Logo**: o ícone "O" em gradiente é um span inline. Troque por
  `<img src="/assets/img/logo.png" alt="Orikai Studio">` quando tiver a arte.
- **Imagens de capa por jogo**: crie `assets/img/abolivion-cover.png`,
  `hurricane-forest-cover.png`, `the-new-era-of-war-cover.png` e insira nos
  `game-card` e no `hero-visual` das páginas.
- **Links dos jogos em desenvolvimento**: hoje apontam para o perfil
  GameJolt (`@SirDronid`). Quando as páginas existirem, troque a URL nos
  três pontos: card na home, botão na página do jogo, e item "Próximos jogos".
