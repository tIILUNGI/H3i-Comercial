# Plano de Implementao

## Estado

- **Fase actual:** Fase 1 concluda (inspeo inicial + diagnstico). 
- **Regra:** no alterar cdigo do website antes da aprovao/seguimento das fases seguintes. Este plano define a execuo tcnica recomendada.

## Princpios de execuo

1. Segurana > Privacidade > Integridade dos dados > Conformidade > Funcionalidade > Performance > Esttica.
2. No inventar dados legais/empresariais. Usar configurao centralizada com `PENDING_VALIDATION` quando faltar informao.
3. No remover funcionalidades sem compreender impacto.
4. No declarar conformidade jurdica sem validao profissional.
5. Testar cada alterao; no declarar testes no executados como passados.

## Fase 2  Conformidade legal (documentao e enquadramento)

**Objectivo:** mapear requisitos legais aplicveis em Angola s funcionalidades reais do site.

**Ficheiros a criar:**
- `docs/MATRIZ_DE_CONFORMIDADE_LEGAL.md`

**Aces:**
- Confirmar identidade do responsvel pelo tratamento (razo social exacta, NIF, registo, morada, contactos).
- Mapear base legal por operao: contacto por WhatsApp/telefone/email, formulrio, mapa embutido, eventual analytics futuro.
- Avaliar obrigaes APD/notificao conforme Lei 22/11 (com validao jurdica).
- Avaliar regras de comunicaes electrnicas/marketing/cookies conforme Lei 23/11.
- Avaliar publicidade/claims conforme Lei 9/17.
- Registar lacunas como pendncias de direco/jurdico.

**Dependncias:** validao jurdica; dados empresariais oficiais.

## Fase 3  Pginas jurdicas e dados institucionais

**Objectivo:** publicar documentao legal coerente com o funcionamento real.

**Ficheiros a criar/alterar:**
- Criar: `politica-de-privacidade.html`, `politica-de-cookies.html`, `termos-e-condicoes.html`, `aviso-legal.html`, `politica-de-seguranca.html`, `propriedade-intelectual.html`.
- Criar: `assets/data/company.json` (ou equivalente) para dados institucionais centralizados.
- Alterar: geradores/templates comuns, `footer`/header, `vercel.json` se necessrio.

**Aces:**
- Centralizar dados empresariais: nome legal, nome comercial, NIF, morada, contactos, horrios, representante legal (se aplicvel), data de actualizao.
- Incluir avisos "sujeito a aprovao da direco e reviso jurdica antes da publicao definitiva" onde apropriado.
- Garantir links cruzados e acesso no rodap.
- No copiar polticas genricas.

**Critrio de aceitao:** pginas acessveis, consistentes, sem dados fictcios.

## Fase 4  Privacidade e proteco de dados

**Objectivo:** implementar transparncia e controlo mnimo de tratamento.

**Ficheiros a alterar/criar:**
- `contacto.html` (camada informativa, checkbox/nota, link para poltica).
- `assets/js/main.js` (gesto de consentimento/formulrio).
- `docs/INVENTARIO_DE_DADOS.md`
- `docs/REGISTO_DE_TRATAMENTOS.md`
- `docs/POLITICA_DE_RETENCAO.md`
- `docs/PROCEDIMENTO_DIREITOS_TITULARES.md`

**Aces:**
- Adicionar bloco de informao no formulrio: responsvel, finalidade, base legal, conservao, destinatrios (WhatsApp/Meta quando aplicvel), direitos, contacto.
- Adicionar checkbox de aceitao da Poltica de Privacidade (no pr-marcada) antes de abrir WhatsApp.
- Adicionar opo separada para marketing (apenas se existir uso de marketing; por defeito no recolher).
- Definir conservao/eliminao para pedidos recebidos por canais externos (processo operacional).
- Criar procedimento para pedidos de titulares.

**Risco a gerir:** formulrio abre WhatsApp com dados em URL; minimizar dados e informar claramente.

## Fase 5  Consent Management Platform (CMP)

**Objectivo:** controlar cookies/scripts no essenciais antes de activao.

**Ficheiros a alterar/criar:**
- `assets/js/main.js` ou `assets/js/consent.js`.
- `assets/css/styles.css`.
- `contacto.html` (substituir iframe por placeholder bloqueado at consentimento).
- Todas as pginas (banner/link de preferncias).
- `docs/INVENTARIO_DE_COOKIES.md`.

**Aces:**
- Implementar banner com: Aceitar todos, Rejeitar opcionais, Personalizar.
- Categorias: estritamente necessrios, funcionais, analticos, marketing.
- Guardar escolha (cookie/localStorage estritamente necessrio para preferncia) com data, verso da poltica e categorias.
- Bloquear Google Maps embed at consentimento funcional/terceiros (categoria definida e justificada).
- Disponibilizar "Preferncias de cookies" no rodap.
- No carregar scripts no essenciais antes de consentimento.

**Teste:** antes de consentimento, sem pedidos ao Google Maps; rejeio persistente; alterao posterior funcional.

## Fase 6  Segurana e cibersegurana

**Objectivo:** endurecer entrega e superfcie de ataque.

**Ficheiros a alterar/criar:**
- `vercel.json` (headers).
- `404.html` (ou equivalente Vercel).
- `docs/RELATORIO_SEGURANCA.md`
- `docs/PROCEDIMENTO_DE_INCIDENTES.md`
- `docs/PLANO_DE_BACKUP.md`

**Aces:**
- Configurar headers: `Content-Security-Policy` (faseada), `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options`/`frame-ancestors` via CSP, `Strict-Transport-Security` aps validao HTTPS/domnio.
- CSP inicial em modo compatvel: permitir self, fonts locais, imagens self/data conforme necessrio; Google Maps apenas aps consentimento e domnio explcito.
- Rever `target="_blank"` e `rel`.
- Adicionar `robots.txt`/`sitemap.xml` com cuidado.
- Definir gesto de segredos (sem segredos no repo), backups do repo/contedo, acesso  Vercel/GitHub.
- Plano de resposta a incidentes e contactos.

**Nota:** HSTS apenas quando domnio final e HTTPS estiverem confirmados.

## Fase 7  Vercel/infra

**Objectivo:** deploy seguro e reproduzvel.

**Aces:**
- Revisar `vercel.json` (headers, redirects, cleanUrls).
- Confirmar domnio empresarial final e certificado.
- Separar produo/preview.
- Configurar variveis de ambiente se surgirem integraes.
- Desactivar exposio de listagens/source maps (no aplicvel actualmente).
- Definir procedimento de rollback.

## Fase 8  SEO, acessibilidade e performance

**Objectivo:** melhorar descoberta e qualidade sem comprometer segurana.

**Aces:**
- Adicionar canonical, OG/Twitter, sitemap, robots, 404.
- JSON-LD (`Organization`/`LocalBusiness`) apenas com dados validados.
- Rever contraste, foco, teclado, semntica, alt text, labels, estados.
- Adicionar controlos de pausa do carrossel ou manter auto-rotao conforme WCAG (avaliar).
- Optimizar imagens (WebP/AVIF, tamanhos), PDF (compresso/verso aprovada).
- Avaliar Core Web Vitals.

## Fase 9  Testes

**Objectivo:** evidncia de funcionamento e segurana.

**Testes mnimos:**
- Link check interno/externo.
- Formulrio: validao, abertura WhatsApp, bloqueio sem consentimento.
- CMP: sem terceiros antes de consentimento; rejeio/aceitao/persistncia.
- Headers em deploy.
- Lighthouse/Axe/Playwright.
- Compatibilidade desktop/tablet/mobile.
- `npm audit` no aplicvel (sem npm); documentar.

**Entregvel:** `docs/RELATORIO_DE_TESTES.md` com comandos/resultados.

## Fase 10  Documentao e entrega

**Entregveis:**
- Auditoria tcnica (este documento).
- Plano (este documento).
- Matriz de conformidade legal.
- Inventrio de dados.
- Registo de tratamentos.
- Poltica de reteno.
- Procedimento direitos titulares.
- Inventrio de cookies.
- Relatrio segurana.
- Procedimento de incidentes.
- Plano de backup.
- Relatrio de testes.
- Guia de deploy.
- Pendncias da direco.
- Relatrio final.

## Ordem recomendada (sprints)

| Sprint | Escopo | Sada |
|---|---:|---|
| S1 | Fase 2 + dados empresariais pendentes | Matriz legal + pendncias |
| S2 | Fase 3 + Fase 4 | Pginas legais + avisos no formulrio |
| S3 | Fase 5 | CMP + bloqueio Google Maps |
| S4 | Fase 6 + Fase 7 | Headers Vercel + hardening + deploy |
| S5 | Fase 8 | SEO/A11y/performance |
| S6 | Fase 9 + Fase 10 | Testes + relatrio final |

## Pendncias imediatas para a direco (bloqueiam publicao final)

- Confirmar denominao legal exacta: "H3i Comercial, Lda" vs "H3I Comercial / Grupo Ferreira & Esteves, LDA".
- NIF, nmero de registo comercial, morada legal/registada completa.
- Email institucional de privacidade/contacto jurdico.
- Representante legal/gestor responsvel pelo website.
- Poltica de conservao e responsveis internos.
- Autorizao para uso de Google Maps embed ou preferncia por alternativa esttica.
- Aprovao jurdica de textos legais.
- Domnio empresarial final.
