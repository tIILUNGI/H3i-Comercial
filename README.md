# H3i Comercial, Lda

Site institucional da H3i Comercial, Lda, empresa angolana com sede em Viana, Luanda, dedicada a solu??es integradas de eleva??o e transporte especial.

## Sobre a empresa

A H3i Comercial, Lda actua desde 2013 na presta??o de servi?os de:

- Pronto socorro autom?vel (ligeiros e pesados)
- Gruas m?veis e eleva??o t?cnica (25T a 80T)
- Transporte especial e cargas fora de medida (low bed at? 60T)
- Cisternas de ?gua e combust?vel (20.000L a 30.000L, frota ADR)
- Log?stica e coordena??o de carga (carga a?rea, portu?ria e contentores)

A opera??o ? feita com frota pr?pria, despacho 24 horas e comunica??o directa por telefone e WhatsApp.

## Cobertura

- Luanda (tempo m?dio de chegada de 45 minutos)
- Bengo
- Cuanza Sul
- Zaire

## Contactos

- Telefone / WhatsApp: +244 933 220 976
- Email: h3icomercial@hotmail.com
- Endere?o: Zona Econ?mica Especial, Via Expresso (Avenida Fidel de Castro), em frente ? Angobest, Viana, Luanda, Angola

## Estrutura do site

O site ? est?tico (HTML, CSS e JavaScript), sem etapa de build.

```text
/
  index.html            P?gina inicial
  servicos.html         Servi?os
  frota.html            Frota e equipamentos
  fotos.html            Arquivo fotogr?fico
  sobre.html            Sobre a empresa
  contacto.html         Contactos e pedido de or?amento
  vercel.json           Configura??o de URLs limpas para a Vercel
  assets/
    css/styles.css      Estilos
    js/main.js          Interac??es
    img/                Fotografias, log?tipos e mapa
    img/thumbs/         Miniaturas do arquivo fotogr?fico
    fonts/              Tipografia local (Plus Jakarta Sans)
    docs/               Documentos para download
```

## Carta de apresenta??o

O site inclui uma carta de apresenta??o institucional em PDF:

- Ficheiro: `assets/docs/cartadeapresentacao.pdf`
- Dispon?vel para download no rodap? e na faixa de contacto do site

## Execu??o local

Como o site usa URLs limpas em produ??o (`/servicos`, `/frota`, etc.), o servidor local deve suportar essa resolu??o. Em alternativa, pode abrir os ficheiros `.html` directamente.

Exemplo com Python (ficheiros directos):

```bash
python -m http.server 4173
```

Depois abrir:

- `http://127.0.0.1:4173/index.html`

Para simular URLs limpas localmente, use um servidor compat?vel (por exemplo `npx serve .`).

## Publica??o

O projecto est? preparado para publica??o est?tica na Vercel. O ficheiro `vercel.json` activa `cleanUrls` para remover a extens?o `.html` dos endere?os p?blicos.
