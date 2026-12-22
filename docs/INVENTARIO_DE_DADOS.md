# Invent?rio de Dados

## ?mbito
Website est?tico da H3i Comercial (sem backend pr?prio/base de dados).

| Categoria | Dados | Fonte | Finalidade | Base legal prov?vel | Destinat?rios | Conserva??o | Observa??es |
|---|---|---|---|---|---|---|---|
| Contacto comercial | Nome, empresa, telefone, local/prov?ncia, servi?o, tipo de pedido, detalhes | Formul?rio contacto (WhatsApp) | Responder pedido/assist?ncia/or?amento | Dilig?ncias pr?-contratuais; consentimento quando aplic?vel | H3i Comercial; WhatsApp/Meta quando utilizador envia | Sem armazenamento no website; conserva??o no canal de recep??o conforme pol?tica interna (PENDENTE) | Formul?rio abre WhatsApp; envio s? ap?s ac??o do utilizador |
| Contacto directo | Dados inclu?dos em chamada/email/WhatsApp | Utilizador | Atendimento | Dilig?ncias pr?-contratuais/interesse leg?timo | H3i Comercial; operador telecom/email/WhatsApp | PENDENTE defini??o interna | Fora do controlo t?cnico do website |
| Prefer?ncia cookies | Escolha de categorias, vers?o, timestamp | Banner CMP | Guardar consentimento/prefer?ncias | Obriga??o legal/interesse leg?timo em provar escolha; estritamente necess?rio | Local no dispositivo do utilizador | At? altera??o/limpeza do browser | `localStorage` chave `h3i_cookie_consent` |
| Dados t?cnicos | IP, logs de acesso/dispositivo | Infraestrutura Vercel/terceiros | Seguran?a, entrega, diagn?stico | Interesse leg?timo/obriga??o legal | Vercel e fornecedores de infraestrutura | Conforme pol?ticas dos fornecedores (PENDENTE valida??o) | N?o geridos pelo c?digo do site |
| Dados de terceiros | Dados t?cnicos/identificadores poss?veis | Google Maps (se consentido) | Mostrar mapa | Consentimento | Google | Conforme Google | Bloqueado at? consentimento funcional |

## PENDENTE
- Confirmar se existem outros canais (CRM, email corporativo, folha de c?lculo) onde pedidos s?o armazenados.
- Definir prazos de conserva??o por tipo de pedido.
