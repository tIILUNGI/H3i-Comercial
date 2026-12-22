# Auditoria T?cnica Inicial

## 1. ?mbito e m?todo

- **Data da auditoria:** 2026-12-22
- **Base auditada:** reposit?rio local `C:\Users\us\h3i-comercial` (tamb?m publicado em `https://github.com/tIILUNGI/H3i-Comercial.git`)
- **Website p?blico informado:** `https://h3i-comercial.vercel.app/`
- **M?todo:** inspe??o est?tica do reposit?rio, leitura de HTML/CSS/JS, verifica??o de configura??o Vercel, pesquisa de refer?ncias a cookies/storage/scripts/formul?rios/terceiros, verifica??o de hist?rico Git e estrutura de ficheiros.
- **Limita??o:** n?o foi executado Lighthouse, OWASP ZAP, teste de headers em produ??o, teste de compatibilidade cross-browser real nem valida??o jur?dica. N?o houve altera??es de c?digo do website nesta fase.

## 2. Resumo executivo

O projecto ? um **site institucional est?tico** (HTML, CSS e JS), sem build, sem backend, sem base de dados e sem depend?ncias de aplica??o declaradas (`package.json` inexistente). A base visual e de conte?do est? funcional para apresenta??o, mas **n?o est? preparada para conformidade legal, privacidade, gest?o de cookies, seguran?a de n?vel empresarial nem opera??o audit?vel**.

Principais conclus?es:
- N?o existem p?ginas legais obrigat?rias/esperadas (Privacidade, Cookies, Termos, Aviso Legal, Seguran?a, Propriedade Intelectual).
- N?o existe gest?o de consentimento de cookies. O site integra um **iframe do Google Maps** na p?gina de contacto, que pode implicar pedidos a terceiros antes de qualquer escolha do utilizador.
- O formul?rio de contacto n?o envia dados para backend; prepara uma mensagem e abre o WhatsApp (`wa.me`). Ainda assim recolhe dados pessoais no UI e n?o apresenta informa??o de privacidade, base legal, conserva??o, direitos do titular ou consentimentos.
- N?o existe configura??o de cabe?alhos de seguran?a no reposit?rio (`vercel.json` cont?m apenas `cleanUrls` e `trailingSlash`).
- N?o existem `robots.txt`, `sitemap.xml`, p?gina 404, metadados sociais/canonical, dados estruturados, manifest/PWA, nem pol?tica de registo/monitoriza??o.
- O JS n?o usa `localStorage`/`sessionStorage`/cookies; n?o foram encontrados scripts de analytics/marketing no c?digo. O risco de terceiros actual concentra-se em Google Maps embed e links externos (WhatsApp, Google Maps, mailto/tel).

## 3. Arquitectura actual

| Item | Estado observado |
|---|---|
| Tipo | Site est?tico multi-p?gina |
| P?ginas | `index.html`, `servicos.html`, `frota.html`, `fotos.html`, `sobre.html`, `contacto.html` |
| Estilos | `assets/css/styles.css` (85.857 bytes) |
| JavaScript | `assets/js/main.js` (32.364 bytes), carregado com `defer` |
| Imagens | `assets/img/*` + `assets/img/thumbs/*` (fotografias reais, log?tipos, favicon, apple-touch-icon, mapa SVG) |
| Fontes | `assets/fonts/jakarta.woff2`, `assets/fonts/jakartalat.woff2` (locais) |
| Documento descarreg?vel | `assets/docs/cartadeapresentacao.pdf` (1.275.984 bytes) |
| Configura??o deploy | `vercel.json` (`cleanUrls: true`, `trailingSlash: false`) |
| Documenta??o | `README.md` |
| Controlo de vers?o | Git, branch `main`, remoto GitHub configurado |
| Backend/API | **Nenhum** encontrado |
| Base de dados | **Nenhuma** encontrada |
| Autentica??o/admin | **Nenhuma** encontrada |
| Depend?ncias Node/Python | **Nenhuma** declarada |

## 4. Estrutura de direct?rios

```text
/
  .gitattributes
  README.md
  contacto.html
  fotos.html
  frota.html
  index.html
  servicos.html
  sobre.html
  vercel.json
  assets/
    css/styles.css
    js/main.js
    docs/cartadeapresentacao.pdf
    fonts/jakarta.woff2
    fonts/jakartalat.woff2
    img/ (fotografias, log?tipos, mapaangola.svg, favicon/apple-touch)
    img/thumbs/ (miniaturas)
```

Observa??es:
- N?o existe `docs/` de conformidade/auditoria (ser? criado nesta fase).
- N?o existem pastas `api/`, `server/`, `admin/`, `middleware/`, `functions/`.
- N?o existem `robots.txt`, `sitemap.xml`, `manifest.*`, `_headers`, `404.html`.

## 5. Tecnologias e vers?es

- **HTML5** est?tico (`<!DOCTYPE html>`, `lang="pt-AO"`).
- **CSS3** manual, com vari?veis CSS, media queries e `prefers-reduced-motion`.
- **JavaScript** vanilla, IIFE, `"use strict"`, sem bundler.
- **Vercel** como alvo de publica??o (configura??o m?nima).
- **Git** para versionamento.
- **Python/ReportLab/Pillow** foram usados localmente para gerar o PDF (ferramenta de trabalho, n?o depend?ncia do site). N?o h? lockfile/manifesto de build.

## 6. Rotas/p?ginas

| Rota limpa (Vercel) | Ficheiro | Finalidade |
|---|---|---|
| `/` | `index.html` | P?gina inicial, hero/carrossel, servi?os, frota, cobertura, CTA |
| `/servicos` | `servicos.html` | Detalhe dos servi?os |
| `/frota` | `frota.html` | Galeria/ficha de frota e equipamento |
| `/fotos` | `fotos.html` | Arquivo fotogr?fico com pesquisa/filtros/lightbox |
| `/sobre` | `sobre.html` | Apresenta??o institucional |
| `/contacto` | `contacto.html` | Contactos, formul?rio WhatsApp, mapa Google, FAQ |

Rotas legais/operacionais esperadas mas inexistentes:
- `/politica-de-privacidade`
- `/politica-de-cookies`
- `/termos-e-condicoes`
- `/aviso-legal`
- `/politica-de-seguranca`
- `/propriedade-intelectual`
- `/404` (ou p?gina de erro equivalente)

## 7. Componentes e comportamentos JS

Ficheiro: `assets/js/main.js`.

| Comportamento | Evid?ncia | Observa??o |
|---|---|---|
| Menu m?vel | `.nav-toggle`, `#mobileMenu` | Controla `aria-expanded`, `aria-label`, fecha por Escape/resize/liga??o |
| Carrossel hero | `.hero-slider`, `[data-hero-track]` | Auto-rota??o com pausa/visibilidade; sem controlos vis?veis ap?s ajuste recente |
| Bot?o WhatsApp flutuante | `.wa-float` | Mostrado por scroll |
| Revela??o ao scroll | `.reveal` + `IntersectionObserver` | Respeita `prefers-reduced-motion` |
| Filtro da frota | `[data-fleet]` | Filtro por categoria |
| Lightbox da frota | `dialog.lightbox` | Acessibilidade b?sica de di?logo nativo |
| FAQ acorde?o | `[data-acc]` | `aria-expanded`/`aria-hidden` |
| Galeria de fotos | `[data-gallery]` | Pesquisa, filtros, viewer com zoom/pan/fullscreen/download |
| Formul?rio contacto | `#quoteForm` | **N?o submete para servidor**; constr?i texto e abre `https://wa.me/244933220976?text=...` |

N?o foram encontrados: `fetch`, `XMLHttpRequest`, cookies, `localStorage`, `sessionStorage`, analytics, pixels, fingerprinting, eval, document.write.

## 8. Formul?rios e pontos de recolha de dados

### 8.1 Formul?rio de contacto (`contacto.html`)

- **Local:** `contacto.html` (formul?rio `#quoteForm`, `action="#"`, `method="post"`).
- **Campos:** Nome (obrigat?rio), Empresa (opcional), Telefone (obrigat?rio), Local/prov?ncia (opcional), Servi?o necess?rio (obrigat?rio), Tipo de pedido (obrigat?rio), Detalhes da opera??o (obrigat?rio).
- **Comportamento real:** `assets/js/main.js` intercepta `submit`, valida com valida??o nativa do browser, monta mensagem e abre WhatsApp.
- **Destino dos dados:** WhatsApp (terceiro) quando o utilizador confirma o envio na aplica??o/janela do WhatsApp; n?o h? endpoint pr?prio.
- **Dados transmitidos por URL:** conte?do da mensagem no par?metro `text` do URL `wa.me`.
- **Aus?ncias:** aviso de privacidade, identidade do respons?vel, finalidade formal, base legal, conserva??o, direitos, contacto de privacidade, consentimento expl?cito quando necess?rio, pol?tica anti-spam, registo de consentimento, confirma??o de envio pr?pria, protec??o backend (n?o aplic?vel por aus?ncia de backend).

### 8.2 Canais directos

- **Telefone:** `tel:+244933220976`.
- **WhatsApp:** `https://wa.me/244933220976`.
- **Email:** `mailto:h3icomercial@hotmail.com`.
- **Mapa externo:** Google Maps search/embed.

## 9. Cookies, armazenamento local e scripts de terceiros

### 9.1 C?digo pr?prio
- **Cookies:** nenhum set/read no c?digo.
- **localStorage/sessionStorage:** nenhum.
- **Scripts pr?prios:** apenas `assets/js/main.js`.

### 9.2 Terceiros observados
| Terceiro | Tipo | P?ginas | Activa??o | Risco/nota |
|---|---|---|---|---|
| Google Maps (`google.com/maps` iframe) | Embed externo | Contacto | Carrega com a p?gina (iframe `loading="lazy"` mas sem bloqueio por consentimento) | Pode definir/permitir cookies/identificadores de terceiros; superf?cie de privacidade/compliance |
| WhatsApp (`wa.me`) | Link externo | Todas (CTA/flutuante/menu) e envio do formul?rio | Por clique do utilizador | Transfer?ncia de dados para terceiro quando utilizado |
| Google Maps (link search/api=1) | Link externo | Contacto | Por clique | Transfer?ncia por navega??o volunt?ria |
| Cliente de email/telefone | Protocolo `mailto:`/`tel:` | V?rias | Por clique | Fora do controlo do site |

N?o foram encontrados: Google Analytics, Meta Pixel, Hotjar, Clarity, reCAPTCHA, chat widgets, fontes Google externas, CDNs JS/CSS.

## 10. SEO e metadados

Presente:
- `lang="pt-AO"`, `meta charset`, `meta viewport`, `title`, `meta description`, `theme-color`, favicon, apple-touch-icon, preload de fonte/imagem.

Ausente:
- canonical;
- robots meta (quando necess?rio);
- Open Graph/Twitter Cards;
- structured data (`application/ld+json`);
- `robots.txt`;
- `sitemap.xml`;
- p?gina 404 personalizada;
- dados empresariais estruturados validados.

## 11. Acessibilidade (inspe??o est?tica)

Pontos positivos:
- `lang="pt-AO"`.
- Skip link (`Saltar para o conte?do principal`).
- `:focus-visible` definido.
- `prefers-reduced-motion` tratado em CSS e JS.
- Uso de `header`, `main`, `footer`, `nav`, `section`, `dialog`.
- Labels associados a campos; `aria-live` no estado do formul?rio.
- Bot?o de menu com `aria-expanded`/`aria-controls`.
- Imagens decorativas com `alt=""` em v?rios casos.

Pontos a validar/corrigir:
- Contraste de cores n?o medido (especialmente texto claro sobre imagens/azuis).
- Carrossel sem controlos vis?veis (auto-rota??o activa) ? validar WCAG 2.2.2.
- Google Maps iframe sem consentimento pr?vio e sem alternativa textual rica al?m do `title`.
- Mensagens de erro do formul?rio dependem da valida??o nativa do browser.
- Foco ap?s abrir WhatsApp/a??es externas n?o requer gest?o especial, mas falta feedback consistente.
- Links que abrem nova janela n?o avisam explicitamente.

## 12. Seguran?a (estado actual)

### 12.1 Pontos positivos
- Sem segredos/credenciais no c?digo fonte.
- Sem backend exposto.
- Sem depend?ncias de runtime para gerir vulnerabilidades.
- Links externos com `rel="noopener"` na maioria dos casos com `target="_blank"`.
- Fontes locais (reduz depend?ncia de terceiros).
- `window.open` com `noopener`/nulifica??o de `opener` no JS.

### 12.2 Lacunas
- **Sem security headers** configurados no `vercel.json`/plataforma (CSP, HSTS, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, frame-ancestors).
- **Sem HTTPS/HSTS verific?vel no reposit?rio** (depende de deploy Vercel/dom?nio final).
- **Google Maps embed** sem controlo de consentimento/CSP definido.
- **Formul?rio** sem protec??o anti-spam/rate limit (n?o h? backend), sem aviso de privacidade.
- **Sem pol?tica de seguran?a** p?blica.
- **Sem procedimento de incidentes/backup** (apesar de ser est?tico, h? necessidade de governa??o do reposit?rio, activos e contas).
- **PDF** grande (1,25 MB) servido publicamente; conte?do deve ser validado pela direc??o.
- **`.gitattributes`** trata PDF como bin?rio (correc??o aplicada); bom.

## 13. Problemas identificados e classifica??o

| ID | Severidade | ?rea | Problema | Evid?ncia |
|---|---|---|---|---|
| F1-001 | CR?TICO | Privacidade/Legal | N?o existem p?ginas legais (Privacidade, Cookies, Termos, Aviso Legal, Seguran?a, Propriedade Intelectual). | Rotas inexistentes; apenas 6 p?ginas HTML |
| F1-002 | CR?TICO | Privacidade/Cookies | N?o existe banner/gestor de consentimento; iframe Google Maps carrega na p?gina de contacto sem escolha pr?via. | `contacto.html` iframe Google Maps; sem CMP no JS |
| F1-003 | ALTO | Privacidade | Formul?rio recolhe dados pessoais sem camada informativa, base legal, conserva??o, direitos, respons?vel e contacto de privacidade. | `contacto.html` formul?rio; `main.js` submit WhatsApp |
| F1-004 | ALTO | Seguran?a | Sem configura??o de security headers (CSP/HSTS/XCTO/Referrer-Policy/Permissions-Policy/frame-ancestors). | `vercel.json` apenas cleanUrls/trailingSlash |
| F1-005 | ALTO | Privacidade/Terceiros | Mensagem de contacto ? colocada em URL `wa.me` com dados pessoais; depende de terceiro externo. | `main.js` constr?i URL WhatsApp com dados do formul?rio |
| F1-006 | ALTO | Governan?a | Dados empresariais legais incompletos/inconsistentes para contexto institucional (NIF, morada legal completa formal, registo, entidade legal exacta). | Site usa "H3i Comercial, Lda"; prompt indica "H3I Comercial / Grupo Ferreira & Esteves, LDA" |
| F1-007 | M?DIO | SEO | Falta `robots.txt`, `sitemap.xml`, canonical, OG/Twitter, structured data e 404. | Aus?ncia de ficheiros/metadados |
| F1-008 | M?DIO | Acessibilidade | Carrossel auto-rotativo sem controlo vis?vel; contraste e navega??o por teclado precisam de teste formal. | `index.html` hero; CSS/JS |
| F1-009 | M?DIO | Seguran?a/Opera??o | Sem p?gina de erro, sem pol?tica de logs/monitoriza??o, sem procedimento de incidentes/backup. | Reposit?rio est?tico sem docs operacionais |
| F1-010 | M?DIO | Qualidade | Formul?rio usa `action="#" method="post"` mas opera por JS; sem fallback acess?vel/sem endpoint; sem anti-spam. | `contacto.html`, `main.js` |
| F1-011 | M?DIO | Performance | PDF grande (1,25 MB) e imagens JPG pesadas; sem variantes modernas (AVIF/WebP) nem pol?tica de cache expl?cita. | `assets/docs`, `assets/img` |
| F1-012 | BAIXO | Confian?a | Links externos abrem nova janela sem aviso textual; mapa embutido sem alternativa de privacidade. | `target="_blank"` em v?rias p?ginas |
| F1-013 | BAIXO | Manuten??o | Geradores Python usados fora do repo (`C:\Users\us\AppData\Local\Temp\opencode\h3i_*.py`) n?o versionados; risco de diverg?ncia. | Hist?rico/estrutura |
| F1-014 | INFORMATIVO | Positivo | Sem analytics/trackers de marketing detectados no c?digo; fontes locais; sem armazenamento local. | Inspe??o JS/HTML |

## 14. D?vida t?cnica

- Conte?do e layout gerados por scripts externos n?o versionados.
- HTML repetido (header/footer) em cada p?gina gerada; risco de inconsist?ncia futura.
- Sem testes automatizados (Playwright/Lighthouse/axe/link-check).
- Sem pipeline CI.
- Sem conven??o de versionamento documental/legal.
- Sem gest?o central de dados empresariais (nome legal, NIF, registo, contactos, pol?tica).

## 15. Melhorias recomendadas (prioridade)

1. Criar camada de conformidade: dados empresariais centralizados + p?ginas legais + avisos nos formul?rios.
2. Implementar CMP real com bloqueio do Google Maps at? consentimento (ou substituir por link/placeholder com consentimento).
3. Adicionar `vercel.json` headers de seguran?a e CSP compat?vel.
4. Criar `robots.txt`, `sitemap.xml`, `404.html`, canonical/OG/JSON-LD validado.
5. Melhorar formul?rio: aviso de privacidade, checkbox de consentimento quando aplic?vel, registo m?nimo/estrat?gia, anti-spam se houver backend.
6. Criar documenta??o de dados, reten??o, direitos dos titulares, incidentes e backup.
7. Executar testes reais (Lighthouse, acessibilidade, links, headers, compatibilidade).

## 16. Estado de prontid?o

**Estado actual: N?O PRONTO para produ??o empresarial/compliance.**

O site pode funcionar como presen?a est?tica b?sica, mas falta governa??o legal, privacidade, seguran?a configurada, documenta??o operacional e valida??es formais.
