# Orikai Studio — Plano de Reescrita (Copy + UX) da Landing Page

Documento de trabalho. O texto pronto para colar está nas seções 4 e 5. O que o site precisa em termos de estrutura, tipografia e "anti-AI" está nas demais seções.

**Fonte externa de referência:** valdrael.pecastudio.tech (site de jogo indie brasileiro, analisado nesta sessão) — o padrão "vitrine" mais próximo do que a Orikai quer ser. Wikipedia "Website design" e "Website usability" para princípios gerais.

---

## 1. Diagnóstico — o que está errado hoje

Lido diretamente do HTML atual (`orikai.github.io/index.html` + `jogos/*/index.html`), os problemas concretos:

### 1.1 Jargão técnico como se fosse valor para o jogador
- **"Godot" aparece como argumento de qualidade na home** (seção `#estudio`, parágrafo 2 e pilar "Motor aberto"): "Trabalhamos com **Godot Engine**, uma tecnologia aberta e de ponta" / "Motor aberto — Desenvolvido em Godot — rápido, leve e 100% open source". Um jogador que escolhe um jogo não está procurando "motor aberto" como feature; isso é jargão interno de desenvolvedor, não copy para o público.
- **"Arte 100% procedural"** como feature na página de Hurricane Forest ("tudo feito por scripts no Godot — sem sprite de banco"). "Procedural" é jargão de implementação; o jogador não sabe nem se liga o que é. O valor real ali é "cada floresta é diferente" (replayabilidade) — e isso nem é dito.
- O `info-grid` das subpáginas de jogo tem tile **"Motor: Godot 4"** ao lado de Preço/Plataforma/Status. Motor não é dado de ficha técnica do jogador.

### 1.2 Repetição e "eco" de fórmula
- "Cada dia traz uma nova ameaça, cada árvore esconde uma ferramenta, cada noite pede criatividade" — construção paralela de 3 itens, padrão que aparece em várias cópias de IA de marketing. O mesmo eco aparece em "Mundos vivos inspirados na Amazônia, com sobrevivência, fantasia e estratégia" (hero) e em "Três mundos, três estilos — todos feitos por nós e todos de graça" (seção jogos).
- "A próxima geração da guerra chega" (card de The New Era of War) — frase grande demais para uma promessa de um jogo que ainda nem começou.

### 1.3 Tom de "venda de serviço" / agência, não de estúdio
- Hero atual: "Somos um estúdio de jogos indie do Brasil. Criamos mundos vivos... Nossos três jogos são gratuitos e você pode jogá-los agora." Soa como pitch de estúdio para cliente ("criamos mundos", "experiências épicas de videogame" — a última é literal na seção `#estudio`).
- "experiências épicas de videogame", "altíssima qualidade", "nascem no Brasil", "provamos que..." — a home inteira fala **sobre o estúdio** antes de falar sobre o **jogo**. Para uma vitrine, a ordem precisa inverter: o produto primeiro, a identidade do estúdio depois, e de forma mais curta.

### 1.4 Título genérico / sem personalidade
- H1 da home é só "Orikai Studio" + eyebrow "◈ Estúdio indie brasileiro". Nada de hook, sem linha de personalidade. Um jogador não se posiciona por "estúdio indie brasileiro" genérico — precisa de um tom, uma imagem, uma frase que grude.
- "Nossos jogos" como H2 de seção na home é literalmente o mais genérico possível.

### 1.5 Faltam elementos de "vitrine" reais
- **Zero screenshots na home** (o único asset visual é `hf-preview-lumberjack.png`, usado só no hero de Hurricane Forest). As três cards de jogo são 100% texto. Uma vitrine de jogo sem imagem de jogo não é vitrine.
- **Nenhum trailer / vídeo / GIF / loop** em nenhuma página.
- **Sem seção "como jogar" / requisitos / tamanho de download** — Abolivion já está na GameJolt, mas a página não diz quanto pesa, se precisa de instalação ou se roda em browser. É o tipo de informação que o jogador quer **antes** de clicar, e o site de referência (Valdrael) resolve isso em duas linhas ("Baixe um arquivo de 262 MB, extraia a pasta e abra o Valdrael").
- **Sem "roadmap" / status honesto** de Hurricane Forest e The New Era of War — as duas páginas têm o bloco "coming soon note" (bom), mas a home trata as três como se tivessem o mesmo peso de "nossos jogos" (na verdade: um disponível, um em desenvolvimento, um "em breve").
- **FAQ só na home** — as subpáginas de jogo não têm FAQ nem seção "comunidade/discord". Uma página de jogo que fala "em desenvolvimento" sem dar **um** lugar para a pessoa se engatar (discord, newsletter, GameJolt follow) é metade do caminho.

### 1.6 Typografia (problem central do "cara de IA/templatizado")
- **Jacquard12 em corpo**: é uma display muito decorativa/irregular para ser lida em parágrafos longos — é o principal motivo de o site ter cara de "site feito por IA" (fonte display errada + copy genérica = o combo que dá essa impressão).
- O par Jacquard12 + Pixelify Sans é interessante para **título/eyebrow**, mas não dá para ser a família de corpo.

---

## 2. Direção de tom

- **Quem fala:** uma equipe de estúdio indie pequeno do Brasil falando **sobre seus jogos**, em primeira pessoa de equipe, sem corporativês.
- **O que evita:** "estúdio de alta qualidade", "experiências épicas", "tecnologia aberta", "desempenho de alto nível", "navegar por uma jornada", qualquer verbo de agência (alavancar, sinergizar, escalar, empoderar).
- **O que usa:** frases curtas, segundo pessoa para o jogador ("você"), nomes de criatura/tempestade/mecânica concretas (o jogador precisa *sentir* o mundo, não receber um resumo de spec sheet), e um leve humor seco brasileiro ("a floresta não perdoa" — que já está no site e **funciona**, manter).
- **GameJolt/@SirDronid:** natural, não "nossa presença na plataforma X". É o lugar onde o jogo está; tratar como endereço, não como conquista de marketing.

---

## 3. Tipografia — 3 pares recomendados (Google Fonts, OFL, leves em woff2)

### 3.1 Space Grotesk (títulos) + Inter (corpo)  — **recomendado para a Orikai**
- **Google Fonts:** [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) (OFL), [Inter](https://fonts.google.com/specimen/Inter) (OFL)
- **Título:** Space Grotesk — geometria com um quique, cara de interface de jogo moderna (muita UI de game usa grotesca geometrica), segura em peso 700/800, sem ser "fantasia medieval".
- **Corpo:** Inter — uma das fontes mais legíveis em corpo do Google Fonts, neutra o suficiente para não competir com a paleta verde/dourado, woff2 leve, suporte completo a pt-BR.
- **Por que é o par mais "seguro" e com menos cara de template:** a dupla é padrão de fato em produto de jogos indie (várias landing pages de estúdio usam grotesca geométrica + neutra legível). O contraste é suficiente para o visual dar personalidade **sem** depender de uma display exótica (o problema que a Jacquard12 cria — a display é "forte demais" para a marca e ilegível no corpo).

### 3.2 Bricolage Grotesque (títulos) + Outfit (corpo)
- **Google Fonts:** [Bricolage Grotesque](https://fonts.google.com/specimen/Bricolage+Grotesque) (OFL, variável, opsz 12..96), [Outfit](https://fonts.google.com/specimen/Outfit) (OFL, variável 300..900)
- **Título:** Bricolage Grotesque — a cara "mais autoral" dos pares recomendados, tem uma tensão entre display e body que dá personalidade sem ser "tema de RPG infantil". Combina muito bem com o dourado da paleta em peso 800.
- **Corpo:** Outfit — geometrica suave, mais "limpa" que a Space Grotesk em corpo, muito legível, OFL, woff2 leve.
- **Uso:** escolha essa se quiser que a Orikai se afaste do padrão "grotesca + Inter" e tenha um título com mais personalidade (o H1 da home, por exemplo, fica mais interessante em Bricolage 800).

### 3.3 Unbounded (títulos) + Space Grotesk (corpo)
- **Google Fonts:** [Unbounded](https://fonts.google.com/specimen/Unbounded) (OFL, variável 200..900), [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) (OFL)
- **Título:** Unbounded — a mais "estremista" dos três; cara de cartaz de trailer de jogo, quase "blockbuster indie". Em 600–800 fica muito bom para o nome do estúdio e nomes dos jogos.
- **Corpo:** Space Grotesk — ainda legível em 400/500 para texto curto a médio (parágrafos até ~3 linhas, bullets, info tiles), mas **não** para blocos longos de lore. Use só aqui se for cortar bastante a extensão do texto de lore na página de Abolivion; caso contrário, troque o corpo de Inter/Bricolage+Outfit.
- **Uso:** para quem quer o site com cara de "estúdio que fez um trailer, não uma landing page" — mas é o par mais arriscado dos 3 em legibilidade de corpo; se a página de Abolivion tiver um parágrafo longo de lore, volta para 3.1 ou 3.2.

**Decisão sugerida:** `3.1` (Space Grotesk + Inter) como padrão, com `3.2` como upgrade visual do H1 da home e dos H1 de cada jogo, se o designer quiser mais personalidade no display sem perder a legibilidade do corpo. As 3 são OFL e servidas em woff2 — nenhuma precisa ser baixada/hospedada localmente (pode trocar o `@font-face` do TTF atual por um `<link>` ao Google Fonts e apagar `Jacquard12.ttf`/`PixelifySans.ttf`).

---

## 4. Reescrita literal — HOME (`index.html`)

Cada bloco está marcado com **onde colar** (classe/sel do HTML atual entre parênteses).

### 4.1 `<title>` + meta description
- `TITLE →` **Orikai Studio — jogos da floresta, feitos no Brasil**
- `META description →` *Abolivion, Hurricane Forest e The New Era of War: três mundos nossos, todos de graça, na GameJolt.*

### 4.2 HERO
- `HERO → eyebrow` **estúdio indie · brasil · jogos da floresta**
- `HERO → h1` **A floresta não perdoa. Também não esquece.**
- `HERO → lede` *A Orikai faz jogos de sobrevivência, fantasia e estratégia inspirados na Amazônia — e cada um deles é de graça, na GameJolt. Comece por Abolivion.*
- `HERO → cta primário` **Jogar Abolivion agora** (link direto para gamejolt.com/games/abolivion/1086828, **não** para `#jogos` — o CTA do hero tem que ser o CTA real)
- `HERO → cta secundário` **Ver os outros dois jogos** (âncora `#jogos`)

> Por quê: o hero atual é "Orikai Studio" + "estúdio indie brasileiro" + "nossos jogos são gratuitos" — zero personalidade. A nova linha de H1 pega a melhor frase que o site **já tinha** ("a floresta não perdoa" — hoje no hero de Hurricane Forest) e a sobe para ser a identidade do estúdio inteiro. O jogador lê e já entende o tom (floresta, ameaça, Brasil, indie) sem nenhum "estúdio de alta qualidade" vazio.

### 4.3 SEÇÃO `#jogos` (as 3 cards)
- `SEÇÃO → h2` **Três mundos, todas de graça**
- `SEÇÃO → sub` *Um já está na GameJolt. Os outros dois estão sendo feitos — aqui tem o que cada um é.*

**Card 1 — Abolivion**
- `CARD → tag` **Jogável agora**
- `CARD → h3` **Abolivion**
- `CARD → texto` *A floresta de Abolivion não dorme. A cada amanhecer, o que você conseguiu construir — e o que deixou escapar — decide como vai ser o dia.*
- `CARD → link primário` **Jogar na GameJolt**
- `CARD → link secundário` **Sobre o jogo**

**Card 2 — Hurricane Forest**
- `CARD → tag` **Em desenvolvimento**
- `CARD → h3` **Hurricane Forest**
- `CARD → texto` *Uma tempestade de verdade, não de tela: cada onda muda o que dá pra fazer com o acampamento. Sobrevivência top-down — a próxima, quando estiver pronta, é aqui que ela sai.*
- `CARD → link primário` **Sobre o jogo**
- `CARD → link secundário` **Acompanhar na GameJolt**

**Card 3 — The New Era of War**
- `CARD → tag` **Em breve**
- `CARD → h3` **The New Era of War**
- `CARD → texto` *Estratégia e tática para quem prefere ganhar no tabuleiro antes de qualquer tiro. A gente ainda está desenhando as regras — mas a ideia já está de pé.*
- `CARD → link primário` **Sobre o jogo**
- `CARD → link secundário` **Acompanhar na GameJolt**

> Cada card continua sendo "vitrine": nome + status + 1 frase que diz **o que o jogo É** (não uma spec sheet) + link para a página dele. Sem "Godot", sem "arte procedural", sem "experiência épica".

### 4.4 SEÇÃO `#estudio` — **encolher muito** (hoje tem 3 parágrafos + 3 pilares, é onde mais parece "venda de agência")
- `SEÇÃO → h2` **Quem está por trás**
- `SEÇÃO → parágrafo único` *A Orikai é um estúdio indie brasileiro. Fazemos jogos de graça, inspirados na floresta e no folclore daqui — e colocamos cada um deles na GameJolt antes de colocar em qualquer lugar. Abolivion já está lá. Os outros dois estão em produção.*
- `SEÇÃO → pilar 1 (identidade) h4` **Floresta primeiro** / `p` *Os mundos vêm da Amazônia e do folclore nacional — não de uma planilha de features.*
- `SEÇÃO → pilar 2 h4` **Gratuito, na GameJolt** / `p` *Sem paywall. A gente joga com você na GameJolt e o jogo muda pelo que a gente ouve ali.*
- `SEÇÃO → pilar 3 h4` **Feito no Brasil** / `p` *Uma equipe pequena, sem patrocínio de publisher. É assim que cada jogo sai.*

> **O que saiu:** toda a seção "Trabalhamos com Godot Engine, uma tecnologia aberta e de ponta..." e o pilar "Motor aberto". Se quiser manter uma menção técnica honesta, fica **só no rodapé** (ver 4.6), nunca no corpo.

### 4.5 FAQ (manter, mas cortar para 3 e reescrever com tom humano)
- `FAQ → item 1`
  - `summary` *Por que os jogos são de graça?*
  - `resposta` *Porque a gente quer que você jogue e dê opinião antes de qualquer coisa. Abolivion já está assim, e os próximos seguem a mesma regra — a GameJolt é onde a gente joga com a comunidade.*
- `FAQ → item 2`
  - `summary` *Em que plataforma os jogos rodam?*
  - `resposta` *Windows, Linux e macOS, na GameJolt. Hurricane Forest e The New Era of War podem ganhar mais plataforma conforme o desenvolvimento — mas a ideia é começar simples e rodar em qualquer PC comum.*
- `FAQ → item 3`
  - `summary` *Como saber quando Hurricane Forest e The New Era of War saírem?*
  - `resposta` *Acompanhe @SirDronid na GameJolt — quando um dos dois estiver pronto, a página dele abre ali primeiro. Abolivion já está disponível: gamejolt.com/games/abolivion/1086828.*

### 4.6 CTA BAND (encima do rodapé)
- `CTA → h2` **Comece por Abolivion.**
- `CTA → p` *Já está na GameJolt, já é de graça, e é o mundo que a gente conhece melhor.*
- `CTA → botão` **Jogar Abolivion na GameJolt**

### 4.7 RODAPÉ (aqui, e só aqui, entra a menção técnica — uma linha, discreta, sem "selo de qualidade")
- `FOOTER → tagline` *Estúdio indie brasileiro. Jogos de sobrevivência, fantasia e estratégia inspirados na Amazônia — todos gratuitos.*
- `FOOTER → linha técnica (nova, pequena, cinza/muted, embaixo do copyright)` *Feito no Godot · hospedado no GitHub Pages*

---

## 5. Reescrita literal — PÁGINA DE ABOLIVION (`jogos/abolivion/index.html`)

Aqui o pedido é **peso de lore/mundo** — o jogador precisa *sentir* o jogo.

### 5.1 `<title>` + meta
- `TITLE →` **Abolivion — a floresta que não dorme**
- `META description →` *Sobreviva nas matas do Abolivion: um mundo aberto inspirado na Amazônia, de graça, jogável agora na GameJolt.*

### 5.2 GAME HERO
- `HERO → h1` **Abolivion**
- `HERO → tags` `Sobrevivência` · `Mundo aberto` · `Gratuito` · `Jogável agora` (tirar "PC" daqui — plataforma vai pro info grid, e "Jogável agora" é mais forte que "PC" como tag)
- `HERO → desc` *A floresta do Abolivion não para de respirar. Dia, tempestade, criatura — cada um deles está te observando. Construa, caça, esconda. E no amanhecer, comece de novo.*
- `HERO → cta primário` **Baixar na GameJolt**
- `HERO → cta secundário` **Ver a página do estúdio na GameJolt** (@SirDronid)
- `HERO → info grid` (4 tiles, sem "Motor"):
  - `Plataforma` → *Windows · Linux · macOS*
  - `Preço` → *Gratuito*
  - `Onde jogar` → *GameJolt*
  - `Status` → *Jogável agora*

### 5.3 SEÇÃO LORICAL (o coração da página — substitui o bloco atual "Um pedaço da floresta para sempre")
- `SEÇÃO → h2` **O que é o Abolivion, de verdade**
- `SEÇÃO → parágrafo de abertura` *Não é um mapa para completar. É um lugar que continua existindo depois que você sai — e volta diferente, da próxima vez que entrar.*
- `SEÇÃO → bloco "Mundo"` h3 **A mata respira.** p *Ciclo dia-noite de verdade: o que é possível de dia vira ameaça à noite. As criaturas não são decoração — cada uma tem um lugar e um motivo para estar ali.*
- `SEÇÃO → bloco "Clima"` h3 **A tempestade chega do nada.** p *Você lê o céu, prepara um abrigue, escolhe o que vai ficar e o que vai embora. Não tem aviso genérico — só a chuva que começa a mudar de direção.*
- `SEÇÃO → bloco "Criação"` h3 **Do galho ao arco.** p *Ferramenta é progresso: um machado de madeira abre o que uma pedra não abre, e cada passo para cima muda o que o mundo deixa você fazer.*

### 5.4 SEÇÃO "COMO JOGAR" (nova — não existe hoje, e é o que falta para virar vitrine de verdade)
- `SEÇÃO → h2` **Pra começar**
- `SEÇÃO → linha 1` **Tamanho do download:** *[preencher com o número real da GameJolt, ex.: ~X MB]*
- `SEÇÃO → linha 2` **Onde:** *baixe direto na GameJolt, sem instalação — ou use no browser, se o seu PC não aguentar rodar.* (ajustar se o jogo não roda no browser)
- `SEÇÃO → linha 3` **Controles:** *mouse e teclado. A gente ainda está polindo os presets — se algo travar, o canal na GameJolt é onde a gente responde primeiro.*

> Essa seção é literalmente o padrão do site de referência (Valdrael): file size + como acessar + onde pedir ajuda. Fica em 3 linhas, não vira manual.

### 5.5 BLOCO "EM BREVO" / PRÓXIMOS (substitui o atual "next-games")
- `SEÇÃO → h3` **O que vem depois**
- `mini-card 1` **Hurricane Forest** — *Sobrevivência top-down. Em desenvolvimento.* → `Sobre o jogo`
- `mini-card 2` **The New Era of War** — *Estratégia e tática. Em breve.* → `Sobre o jogo`

### 5.6 CTA FINAL (substitui a ausência atual — a página de Abolivion não tem CTA final, só a info grid)
- `CTA → p` *Já está disponível, já é de graça. É o mundo da Orikai — comece por aqui.*
- `CTA → botão` **Baixar Abolivion na GameJolt**

---

## 6. Reescrita literal — PÁGINA DE HURRICANE FOREST (`jogos/hurricane-forest/index.html`)

### 6.1 `<title>` + meta
- `TITLE →` **Hurricane Forest — sobrevivência em tempestade**
- `META description →` *Sobreviva à tempestade em Hurricane Forest, nosso jogo de sobrevivência top-down. Em desenvolvimento — a página na GameJolt abre quando estiver pronta.*

### 6.2 GAME HERO
- `HERO → h1` **Hurricane Forest**
- `HERO → tags` `Sobrevivência` · `Top-down` · `Em desenvolvimento` · `Gratuito (quando sair)` — **tirar a tag "Godot"**
- `HERO → desc` *Uma tempestade de verdade, não de tela. Cada onda muda o que dá pra fazer com o acampamento — e a floresta não perdoa quem não se mexe primeiro.*
- `HERO → cta primário` **Acompanhar na GameJolt** (@SirDronid)
- `HERO → cta secundário` **Jogar Abolivion enquanto isso** (link interno)
- `HERO → info grid` (sem "Motor"):
  - `Plataforma` → *Windows (PC)*
  - `Preço` → *Gratuito*
  - `Gênero` → *Sobrevivência / simulação*
  - `Status` → *Em desenvolvimento*

### 6.3 SEÇÃO "O QUE É" (substitui o atual "A tempestade chegou" + a feature com "arte 100% procedural")
- `SEÇÃO → h2` **O jogo é assim, até aqui**
- `SEÇÃO → p` *Uma tempestade avança pela mata em ondas. Você mantém o acampamento em pé entre uma onda e a outra — e decide, a cada uma, o que vale a pena proteger.*
- `SEÇÃO → feature 1 h3` **Gerenciar o acampamento** p *Estrutura, comida, abrigo — o que sobra de uma onda é o que define a próxima.*
- `SEÇÃO → feature 2 h3` **Ler a tempestade** p *Cada onda é diferente. Há espaço pra ler o vento, preparar rota de fuga e ainda salvar o que der tempo.*
- `SEÇÃO → feature 3 h3` *(substitui "arte 100% procedural")* **Um mundo que se rearranja** p *O cenário reage ao que você constrói — quando a tempestade passa, o que sobra em pé é o seu problema do próximo amanhecer.*

### 6.4 BLOCO "EM DESENVOLVIMENTO" (reaproveita o bloco atual `coming-soon-note`, reescrito mais curto e menos "note institucional")
- `NOTA →` *Hurricane Forest ainda está em produção — a página dele na GameJolt abre quando estiver pronto. Enquanto isso: @SirDronid tem Abolivion, já jogável.*

### 6.5 MINI-GRID "OUTROS JOGOS" (igual à 5.5, só trocando os dois nomes)
- Abolivion: **Sobrevivência de mundo aberto. Disponível agora.**
- The New Era of War: **Estratégia e tática. Em breve.**

### 6.6 RODAPÉ — manter tagline + linha técnica ("Feito no Godot · hospedado no GitHub Pages") como na home, e **tirar** a menção a Godot do corpo da página (hoje aparece em `META description`, no `desc` do hero, no info grid "Motor: Godot 4", na feature "procedural em Godot", e no `figcaption` — todas saem; sobra só a linha do rodapé).

---

## 7. Reescrita literal — PÁGINA DE THE NEW ERA OF WAR (`jogos/the-new-era-of-war/index.html`)

### 7.1 `<title>` + meta
- `TITLE →` **The New Era of War — estratégia, ainda em desenho**
- `META description →` *Nosso jogo de estratégia e tática: as regras da guerra foram reescritas, e a vitória se decide antes do primeiro tiro. Em breve.*

### 7.2 GAME HERO
- `HERO → h1` **The New Era of War**
- `HERO → tags` `Estratégia` · `Tática` · `Em breve`
- `HERO → desc` *As regras da guerra mudaram — e a gente está desenhando um jogo onde isso importa de verdade. A vitória não se decide no calor da batalha; se decide antes dela.*
- `HERO → cta primário` **Acompanhar na GameJolt**
- `HERO → cta secundário` **Jogar Abolivion enquanto isso**
- `HERO → info grid` (sem "Motor"):
  - `Gênero` → *Estratégia / tática*
  - `Plataforma` → *Windows (PC)*
  - `Preço` → *Gratuito (planejado)*
  - `Status` → *Em breve*

### 7.3 SEÇÃO "O QUE É" (substitui o atual "O tabuleiro mudou" — 1 a 2 frases fortes + um bloco curto, já que o pedido é "copy em breve mas com personalidade")
- `SEÇÃO → h2` **Ainda estamos desenhando as regras**
- `SEÇÃO → p` *A ideia está de pé: um conflito onde as regras da guerra foram reescritas, e cada decisão sua no mapa tem peso antes de qualquer batalha. O resto — as regras de verdade, os cenários — está sendo desenhado agora, com a ajuda de quem vai testar quando a página na GameJolt abrir.*

### 7.4 BLOCO "EM BREVE" (reaproveita o `coming-soon-note` atual, mais curto)
- `NOTA →` *The New Era of War ainda não está disponível — a página dele na GameJolt abre no lançamento. Enquanto isso, @SirDronid tem Abolivion, já jogável.*

### 7.5 MINI-GRID "OUTROS JOGOS"
- Abolivion: **Sobrevivência de mundo aberto. Disponível agora.**
- Hurricane Forest: **Sobrevivência top-down. Em desenvolvimento.**

### 7.6 RODAPÉ — mesma regra da home/Hurricane Forest: tagline + linha técnica, nada mais.

---

## 8. Mudanças estruturais de UX por página

**Home**
- [ ] Trocar CTA primário do hero (`#jogos`) para o link **direto** de download na GameJolt (hoje o CTA do hero é uma âncora interna — o jogador quer ir para o jogo, não "ver os jogos" de novo).
- [ ] Adicionar **imagem de capa** em cada uma das 3 `game-card` (hoje são 100% texto — é a mudança mais impactante em "vitrine"). Uma thumbnail 16:9 por jogo, mesmo que só Abolivion tenha imagem boa hoje; as outras duas podem usar um card com arte/teaser próprio.
- [ ] Trocar a seção `#estudio` de 3 parágrafos + 3 pilares por **1 parágrafo + 3 pilares** (ver 4.4) — hoje é a seção mais "venda de serviço" do site inteiro.
- [ ] Adicionar uma **linha de imagem/trailer** na home: ao menos 1 GIF curto ou vídeo de 15–20s do Abolivion rodando, **antes** da seção de jogos — um vídeo de gameplay de 15s na home muda completamente a percepção de "estúdio real" vs "landing genérica".
- [ ] Manter FAQ, mas cortar de 4 para 3 itens e reescrever (ver 4.5).

**Abolivion**
- [ ] Adicionar seção "Pra começar" com tamanho de download + onde acessar + onde pedir ajuda (ver 5.4) — é literalmente a estrutura do site de referência (Valdrael).
- [ ] Substituir o bloco "Um pedaço da floresta para sempre" por 3 blocos curtos de lore (mundo/clima/criação, ver 5.3).
- [ ] Adicionar **screenshots** (mínimo 3) na seção de lore — hoje a página de Abolivion **não tem nenhuma imagem** (`shot-frame` só existe em Hurricane Forest).
- [ ] Adicionar CTA final "Baixar na GameJolt" (hoje a página termina na mini-grid, sem fechamento).
- [ ] Opcional: embed de um trailer curto (YouTube/YouTube Shorts ou um `<video>` próprio) entre o hero e a seção de lore.

**Hurricane Forest / The New Era of War**
- [ ] Trocar o bloco `coming-soon-note` de "nota institucional" para a versão mais curta (ver 6.4 / 7.4) — mesmo conteúdo, 30% menos texto.
- [ ] Tirar toda menção a "Godot" do corpo (tags, info grid, feature "procedural") e manter **só** a linha técnica no rodapé (ver 4.7 / 6.6 / 7.6).
- [ ] Manter o `shot-frame` atual em Hurricane Forest (é o único asset visual real do site — a imagem do lenhador) e trocar o `figcaption` para não citar "Godot" nem "procedural".
- [ ] Para The New Era of War, que hoje **não tem nenhuma imagem**, adicionar ao menos um teaser/arte de conceito (mesmo que seja só a tela de "em desenho" + o tabuleiro) — uma página de jogo sem imagem nenhuma, mesmo "em breve", passa menos confiança que uma com uma arte conceitual.
- [ ] Adicionar uma seção "como acompanhar / onde testar" (link para @SirDronid + uma linha sobre receber a página da GameJolt quando sair) em ambas, para que o "em breve" não termine no vazio.

**Rodapé (todas as páginas)**
- [ ] Adicionar a linha técnica discreta "Feito no Godot · hospedado no GitHub Pages" **só aqui**, como decisão de transparência, não como argumento de venda (ver 4.7).

---

## 9. Antenas anti-"site de IA" — 12 sinais concretos para evitar nesta reescrita

Baseado em padrões comuns de "AI-slop" em copy de site (referências: valdrael.pecastudio.tech como contraponto humano; padrões gerais de copywriting detectável como gerado por IA; princípios de design de site para marketing na Wikipedia "Website design").

| # | Sinal a evitar | Por quê / onde aparece hoje |
|---|---|---|
| 1 | **Bullet points genéricos de "features"** (3 cards idênticos de h3 + p, sem detalhe específico do jogo) | É exatamente o padrão da seção `#estudio` e do `feature-list` atual — cada card é "ícone + nome de feature + 1 frase genérica". A reescrita 4.3/5.3 troca por texto que diz **o que é específico do Abolivion**, não o que é "uma feature de um jogo de sobrevivência". |
| 2 | **"Navegar por uma jornada" / "uma jornada" / "percurso"** | Não aparece hoje, mas é a palavra mais cara da copy de IA de marketing em pt-BR. **Bans:** jornada, percurso, trilha (metaphórica). |
| 3 | **"Desempenho de alto nível", "alta qualidade", "altíssima qualidade"** | Aparece **agora** na home ("jogos indie de altíssima qualidade podem nascer no Brasil"). **Banido** — não se diz "qualidade" para o próprio jogo; mostra, não afirma. |
| 4 | **Excesso de em-dash (—) no meio de frase** | A copy atual já usa bastante; o padrão típico de IA é 3+ em-dashes por parágrafo. Limite: **no máximo 1 por parágrafo**, e de preferência 0. |
| 5 | **Estrutura "não é X, é Y" repetida** | Padrão forte de IA ("não é um jogo, é uma experiência"). Aparece levemente no texto atual ("cada dia... cada árvore... cada noite..." — paralelismo de 3). **Banir paralelismo triplo** no mesmo parágrafo. |
| 6 | **Verbos de "sinergia/alavancar/escalar/empoderar"** | Não aparecem hoje, mas são o sinal mais claro de copy corporativa/IA. **Bans:** alavancar, sinergizar, escalar, empoderar, otimizar (em contexto de produto para o jogador), "experiência imersiva". |
| 7 | **H2 de 3 palavras + sublinhado/underline decorativo** (ex.: "Nossos jogos" com a palavra em dourado sublinhado) | É o padrão visual do site atual (`.section-head h2 .accent` em dourado). **Trocar o H2 por frase com personalidade** (ver 4.3: "Três mundos, todas de graça") e **remover o sublinhado** — deixar o `.accent` como cor, não como sublinhado. |
| 8 | **Gradiente de texto no H1 (branco→dourado)** | O site atual usa `linear-gradient(180deg, #fff 20%, var(--gold-2) 70%, var(--gold))` no H1. É um dos "gradientes genéricos" mais associados a template/IA hoje. **Trocar por texto sólido** (dourado puro, ou branco + uma palavra em dourado sem gradient). |
| 9 | **Eyebrow com símbolo geométrico + "estúdio indie" genérico** ("◈ Estúdio indie brasileiro") | O "◈" + rótulo genérico é um padrão de "landing page de IA" (símbolo decorativo + tag de categoria). **Trocar por uma linha concreta** (ver 4.2: "estúdio indie · brasil · jogos da floresta"). |
| 10 | **Adjetivos de "épico/místico" sem ancoragem** ("tempestade de proporções épicas", "experiências épicas de videogame") | Aparece **agora** em duas páginas. **Banir** "épicos", "místico", "imponente" como adjetivo de marketing — trocar por **imagem concreta** ("uma tempestade que chega em ondas" é melhor que "tempestade épica"). |
| 11 | **Frase de "missão" abstrata no hero** ("nascemos para provar que...") | Aparece **agora** na seção `#estudio`. **Trocar por fato concreto** (o estúdio faz X, onde, como — ver 4.4). |
| 12 | **Loque/lorem ou copy placeholder óbvio** ("sua marca aqui", "seu jogo de sobrevivência") | Não aparece hoje, mas entra facilmente se a reescrita for feita em lote — **revisar cada página por nome específico de criatura/tempestade/jogo, não por categoria genérica**. |

**Regra geral de teste final:** ler cada página em voz alta como se fosse um amigo descrevendo o jogo para outro. Se em algum ponto a frase "soa como apresentação de pitch corporativo", cortar e reescrever em 1 frase mais curta e específica. Se a página precisa de mais de um adjetivo para vender uma ideia, a ideia provavelmente é a errada — trocar pela **mecânica concreta** (ex.: "tempestade chega em ondas" em vez de "experiência épica de sobrevivência").

---

## 10. Resumo do que mudou em relação ao site atual

| Aspecto | Antes | Depois |
|---|---|---|
| H1 home | "Orikai Studio" (genérico) | "A floresta não perdoa. Também não esquece." |
| CTA primário do hero | `#jogos` (âncora) | Download direto na GameJolt |
| Godot no corpo | 4+ menções (pilar, info grid, tag, figcaption) | 1 linha no rodapé, só |
| Seção `#estudio` | 3 parágrafos + "altíssima qualidade" + pilar "Motor aberto" | 1 parágrafo + 3 pilares curtos, sem "qualidade" nem "motor" |
| Imagens na home | 0 | 3 thumbnails + 1 vídeo/GIF de gameplay |
| Screenshots em Abolivion | 0 | 3 mínimo + trailer opcional |
| Seção "como jogar" | não existe | 3 linhas (tamanho / onde / ajuda) |
| FAQ | 4 itens, tom institucional | 3 itens, tom humano, com link direto para o jogo |
| Tipografia | Jacquard12 (decorativa) no corpo | Space Grotesk / Inter (OFL, leves, legíveis) |

**Próximo passo (se for executar):** trocar `@font-face` (Jacquard12/PixelifySans) por um `<link>` ao Google Fonts (Space Grotesk + Inter, ver 3.1), reescrever os 4 HTMLs com o texto literal das seções 4–7, adicionar as imagens (thumbnails nas cards + screenshots em Abolivion + 1 vídeo na home), e publicar.
