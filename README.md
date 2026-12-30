# Orikai Studio — Site oficial

Landing page do Orikai Studio, estúdio indie brasileiro de jogos.

## Estrutura

```
orikai.github.io/
├── index.html                      # Home (hero + jogos + estúdio + FAQ)
├── jogos/
│   ├── abolivion/                 # Subpágina Abolivion
│   │   └── index.html
│   ├── hurricane-forest/          # Subpágina Hurricane Forest
│   │   └── index.html
│   └── the-new-era-of-war/        # Subpágina The New Era of War
│       └── index.html
├── assets/
│   ├── css/main.css               # Design system (verde + dourado + azul)
│   ├── js/main.js                 # JS leve (FAQ, ano)
│   ├── fonts/                     # Jacquard12 + PixelifySans (OFL)
│   └── img/                       # Imagens dos jogos
├── robots.txt
└── sitemap.xml
```

## Publicar no GitHub Pages

O repositório `TangariK/orikai-studio` publica como **project site**:
`https://tangarik.github.io/orikai-studio/`.

Para criar/atualizar:

```bash
cd orikai-studio          # pasta que contém orikai.github.io
git add .
git commit -m "Orikai Studio — atualização"
git push
```

No repositório (primeira vez), vá em **Settings → Pages** →
Source: *Deploy from a branch* → branch `main`, folder `orikai.github.io` → Save.
Depois o site publica sozinho em ~2 minutos.

> Todos os links internos são **relativos** (`../assets/...`), então o site
> funciona no prefixo `/orikai-studio`. Se quiser publicar em outro repositório
> ou mover para a raiz de `TangariK.github.io` (user site), troque os
> caminhos relativos de volta para absolutos (`/assets/...`, `/jogos/...`).



## Personalizar

- **Logo**: substitua a "brand-mark" (ícone "O" em gradiente) por uma
  imagem. Troque `<span class="brand-mark">O</span>` por
  `<img class="brand-mark" src="/assets/img/logo.png" alt="Orikai Studio">`.
- **Imagens de capa de jogo**: adicione em `assets/img/` e use nos
  `game-card` e no `hero-visual` de cada página.
- **Links GameJolt**: os dois jogos em desenvolvimento apontam para o
  perfil `@SirDronid`. Quando as páginas dos jogos forem criadas,
  troque a URL.
