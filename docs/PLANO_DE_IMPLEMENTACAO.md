# Plano de Implementa??o

## Estado

- **Fase actual:** Fase 1 conclu?da (inspe??o inicial + diagn?stico). 
- **Regra:** n?o alterar c?digo do website antes da aprova??o/seguimento das fases seguintes. Este plano define a execu??o t?cnica recomendada.

## Princ?pios de execu??o

1. Seguran?a > Privacidade > Integridade dos dados > Conformidade > Funcionalidade > Performance > Est?tica.
2. N?o inventar dados legais/empresariais. Usar configura??o centralizada com `PENDING_VALIDATION` quando faltar informa??o.
3. N?o remover funcionalidades sem compreender impacto.
4. N?o declarar conformidade jur?dica sem valida??o profissional.
5. Testar cada altera??o; n?o declarar testes n?o executados como passados.

## Fase 2 ? Conformidade legal (documenta??o e enquadramento)

**Objectivo:** mapear requisitos legais aplic?veis em Angola ?s funcionalidades reais do site.

**Ficheiros a criar:**
- `docs/MATRIZ_DE_CONFORMIDADE_LEGAL.md`

**Ac??es:**
- Confirmar identidade do respons?vel pelo tratamento (raz?o social exacta, NIF, registo, morada, contactos).
- Mapear base legal por opera??o: contacto por WhatsApp/telefone/email, formul?rio, mapa embutido, eventual analytics futuro.
- Avaliar obriga??es APD/notifica??o conforme Lei 22/11 (com valida??o jur?dica).
- Avaliar regras de comunica??es electr?nicas/marketing/cookies conforme Lei 23/11.
- Avaliar publicidade/claims conforme Lei 9/17.
- Registar lacunas como pend?ncias de direc??o/jur?dico.

**Depend?ncias:** valida??o jur?dica; dados empresariais oficiais.

## Fase 3 ? P?ginas jur?dicas e dados institucionais

**Objectivo:** publicar documenta??o legal coerente com o funcionamento real.

**Ficheiros a criar/alterar:**
- Criar: `politica-de-privacidade.html`, `politica-de-cookies.html`, `termos-e-condicoes.html`, `aviso-legal.html`, `politica-de-seguranca.html`, `propriedade-intelectual.html`.
- Criar: `assets/data/company.json` (ou equivalente) para dados institucionais centralizados.
- Alterar: geradores/templates comuns, `footer`/header, `vercel.json` se necess?rio.

**Ac??es:**
- Centralizar dados empresariais: nome legal, nome comercial, NIF, morada, contactos, hor?rios, representante legal (se aplic?vel), data de actualiza??o.
- Incluir avisos "sujeito a aprova??o da direc??o e revis?o jur?dica antes da publica??o definitiva" onde apropriado.
- Garantir links cruzados e acesso no rodap?.
- N?o copiar pol?ticas gen?ricas.

**Crit?rio de aceita??o:** p?ginas acess?veis, consistentes, sem dados fict?cios.

## Fase 4 ? Privacidade e protec??o de dados

**Objectivo:** implementar transpar?ncia e controlo m?nimo de tratamento.

**Ficheiros a alterar/criar:**
- `contacto.html` (camada informativa, checkbox/nota, link para pol?tica).
- `assets/js/main.js` (gest?o de consentimento/formul?rio).
- `docs/INVENTARIO_DE_DADOS.md`
- `docs/REGISTO_DE_TRATAMENTOS.md`
- `docs/POLITICA_DE_RETENCAO.md`
- `docs/PROCEDIMENTO_DIREITOS_TITULARES.md`

**Ac??es:**
- Adicionar bloco de informa??o no formul?rio: respons?vel, finalidade, base legal, conserva??o, destinat?rios (WhatsApp/Meta quando aplic?vel), direitos, contacto.
- Adicionar checkbox de aceita??o da Pol?tica de Privacidade (n?o pr?-marcada) antes de abrir WhatsApp.
- Adicionar op??o separada para marketing (apenas se existir uso de marketing; por defeito n?o recolher).
- Definir conserva??o/elimina??o para pedidos recebidos por canais externos (processo operacional).
- Criar procedimento para pedidos de titulares.

**Risco a gerir:** formul?rio abre WhatsApp com dados em URL; minimizar dados e informar claramente.

## Fase 5 ? Consent Management Platform (CMP)

**Objectivo:** controlar cookies/scripts n?o essenciais antes de activa??o.

**Ficheiros a alterar/criar:**
- `assets/js/main.js` ou `assets/js/consent.js`.
- `assets/css/styles.css`.
- `contacto.html` (substituir iframe por placeholder bloqueado at? consentimento).
- Todas as p?ginas (banner/link de prefer?ncias).
- `docs/INVENTARIO_DE_COOKIES.md`.

**Ac??es:**
- Implementar banner com: Aceitar todos, Rejeitar opcionais, Personalizar.
- Categorias: estritamente necess?rios, funcionais, anal?ticos, marketing.
- Guardar escolha (cookie/localStorage estritamente necess?rio para prefer?ncia) com data, vers?o da pol?tica e categorias.
- Bloquear Google Maps embed at? consentimento funcional/terceiros (categoria definida e justificada).
- Disponibilizar "Prefer?ncias de cookies" no rodap?.
- N?o carregar scripts n?o essenciais antes de consentimento.

**Teste:** antes de consentimento, sem pedidos ao Google Maps; rejei??o persistente; altera??o posterior funcional.

## Fase 6 ? Seguran?a e ciberseguran?a

**Objectivo:** endurecer entrega e superf?cie de ataque.

**Ficheiros a alterar/criar:**
- `vercel.json` (headers).
- `404.html` (ou equivalente Vercel).
- `docs/RELATORIO_SEGURANCA.md`
- `docs/PROCEDIMENTO_DE_INCIDENTES.md`
- `docs/PLANO_DE_BACKUP.md`

**Ac??es:**
- Configurar headers: `Content-Security-Policy` (faseada), `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options`/`frame-ancestors` via CSP, `Strict-Transport-Security` ap?s valida??o HTTPS/dom?nio.
- CSP inicial em modo compat?vel: permitir self, fonts locais, imagens self/data conforme necess?rio; Google Maps apenas ap?s consentimento e dom?nio expl?cito.
- Rever `target="_blank"` e `rel`.
- Adicionar `robots.txt`/`sitemap.xml` com cuidado.
- Definir gest?o de segredos (sem segredos no repo), backups do repo/conte?do, acesso ? Vercel/GitHub.
- Plano de resposta a incidentes e contactos.

**Nota:** HSTS apenas quando dom?nio final e HTTPS estiverem confirmados.

## Fase 7 ? Vercel/infra

**Objectivo:** deploy seguro e reproduz?vel.

**Ac??es:**
- Revisar `vercel.json` (headers, redirects, cleanUrls).
- Confirmar dom?nio empresarial final e certificado.
- Separar produ??o/preview.
- Configurar vari?veis de ambiente se surgirem integra??es.
- Desactivar exposi??o de listagens/source maps (n?o aplic?vel actualmente).
- Definir procedimento de rollback.

## Fase 8 ? SEO, acessibilidade e performance

**Objectivo:** melhorar descoberta e qualidade sem comprometer seguran?a.

**Ac??es:**
- Adicionar canonical, OG/Twitter, sitemap, robots, 404.
- JSON-LD (`Organization`/`LocalBusiness`) apenas com dados validados.
- Rever contraste, foco, teclado, sem?ntica, alt text, labels, estados.
- Adicionar controlos de pausa do carrossel ou manter auto-rota??o conforme WCAG (avaliar).
- Optimizar imagens (WebP/AVIF, tamanhos), PDF (compress?o/vers?o aprovada).
- Avaliar Core Web Vitals.

## Fase 9 ? Testes

**Objectivo:** evid?ncia de funcionamento e seguran?a.

**Testes m?nimos:**
- Link check interno/externo.
- Formul?rio: valida??o, abertura WhatsApp, bloqueio sem consentimento.
- CMP: sem terceiros antes de consentimento; rejei??o/aceita??o/persist?ncia.
- Headers em deploy.
- Lighthouse/Axe/Playwright.
- Compatibilidade desktop/tablet/mobile.
- `npm audit` n?o aplic?vel (sem npm); documentar.

**Entreg?vel:** `docs/RELATORIO_DE_TESTES.md` com comandos/resultados.

## Fase 10 ? Documenta??o e entrega

**Entreg?veis:**
- Auditoria t?cnica (este documento).
- Plano (este documento).
- Matriz de conformidade legal.
- Invent?rio de dados.
- Registo de tratamentos.
- Pol?tica de reten??o.
- Procedimento direitos titulares.
- Invent?rio de cookies.
- Relat?rio seguran?a.
- Procedimento de incidentes.
- Plano de backup.
- Relat?rio de testes.
- Guia de deploy.
- Pend?ncias da direc??o.
- Relat?rio final.

## Ordem recomendada (sprints)

| Sprint | Escopo | Sa?da |
|---|---:|---|
| S1 | Fase 2 + dados empresariais pendentes | Matriz legal + pend?ncias |
| S2 | Fase 3 + Fase 4 | P?ginas legais + avisos no formul?rio |
| S3 | Fase 5 | CMP + bloqueio Google Maps |
| S4 | Fase 6 + Fase 7 | Headers Vercel + hardening + deploy |
| S5 | Fase 8 | SEO/A11y/performance |
| S6 | Fase 9 + Fase 10 | Testes + relat?rio final |

## Pend?ncias imediatas para a direc??o (bloqueiam publica??o final)

- Confirmar denomina??o legal exacta: "H3i Comercial, Lda" vs "H3I Comercial / Grupo Ferreira & Esteves, LDA".
- NIF, n?mero de registo comercial, morada legal/registada completa.
- Email institucional de privacidade/contacto jur?dico.
- Representante legal/gestor respons?vel pelo website.
- Pol?tica de conserva??o e respons?veis internos.
- Autoriza??o para uso de Google Maps embed ou prefer?ncia por alternativa est?tica.
- Aprova??o jur?dica de textos legais.
- Dom?nio empresarial final.
