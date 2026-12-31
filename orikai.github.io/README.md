# Orikai Studio — Landing Page

Estático (HTML + CSS + JS vanilla, sem framework), publicado no GitHub Pages.

**Site no ar:** https://tangarik.github.io/orikai-studio/
**Repositório:** https://github.com/TangariK/orikai-studio

## Estrutura

```
.github/workflows/pages-deploy.yml    → deploy automático via GitHub Actions
orikai.github.io/                     ← pasta publicada (project site)
├── index.html                       →  /
├── jogos/abolivion/index.html       →  /jogos/abolivion/
├── jogos/hurricane-forest/index.html→  /jogos/hurricane-forest/
├── jogos/the-new-era-of-war/index.html → /jogos/the-new-era-of-war/
├── assets/css/main.css
├── assets/js/main.js
├── assets/fonts/Jacquard12.ttf, PixelifySans.ttf   (SIL OFL, do projeto Hurricane Forest)
├── assets/img/
│   ├── hf-scene-forest.png    # cena da cutscene (floresta)
│   ├── hf-scene-storm.png     # cena da cutscene (tempestade)
├── robots.txt, sitemap.xml
└── README.md
```

## Como funciona o deploy

O repositório é configurado para GitHub Pages com `build_type: workflow`.
Toda push na branch `main` que toques em `orikai.github.io/**` dispara o
workflow `.github/workflows/pages-deploy.yml`, que faz o deploy da pasta
`orikai.github.io/` para `https://tangarik.github.io/orikai-studio/`
em ~1–2 minutos.

Para atualizar o site:

```bash
cd orikai-studio
git add .
git commit -m "Orikai Studio — atualização"
git push
# acompanhe: https://github.com/TangariK/orikai-studio/actions
```

> Os links internos são **relativos** (`../assets/...`), o que faz o site
> funcionar com o prefixo do project site (`/orikai-studio`). Se um dia
> migrar para um user site (raiz de `TangariK.github.io`), troque para
> caminhos absolutos (`/assets/...`).

## SEO / AEO

- `robots.txt` + `sitemap.xml` com as 4 URLs públicas
- Meta title/description/canonical por página
- Open Graph + Twitter Cards
- JSON-LD: `Organization` (home) e `VideoGame` (cada jogo)
- FAQ com `<details>` na home (bom para rich results)

## Personalizar

- **Logo**: o ícone "O" em gradiente é um span inline no `.brand`. Troque
  por `<img src="../assets/img/logo.png" alt="Orikai Studio">` quando tiver a arte.
- **Imagens de capa por jogo**: crie `assets/img/abolivion-cover.png`,
  `hurricane-forest-cover.png`, `the-new-era-of-war-cover.png` e insira nos
  `game-card` da home e nos `hero-visual` das páginas de jogo.
- **Links dos jogos em desenvolvimento**: hoje apontam para o perfil
  GameJolt (`@SirDronid`). Quando as páginas dos jogos existirem, troque a
  URL em três pontos: card na home, botão na página do jogo, e seção
  "Próximos jogos" das outras páginas.
- **URLs canônicas/OG/sitemap**: estão hardcoded com
  `https://tangarik.github.io/orikai-studio/...` — atualize se mudar de
  domínio/repositório.
