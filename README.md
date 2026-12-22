# H3i Comercial, Lda

Site institucional da H3i Comercial, Lda, empresa angolana com sede em Viana, Luanda, dedicada a solues integradas de elevao e transporte especial.

## Sobre a empresa

A H3i Comercial, Lda actua desde 2013 na prestao de servios de:

- Pronto socorro automvel (ligeiros e pesados)
- Gruas mveis e elevao tcnica (25T a 80T)
- Transporte especial e cargas fora de medida (low bed at 60T)
- Cisternas de gua e combustvel (20.000L a 30.000L, frota ADR)
- Logstica e coordenao de carga (carga area, porturia e contentores)

A operao  feita com frota prpria, despacho 24 horas e comunicao directa por telefone e WhatsApp.

## Cobertura

- Luanda (tempo mdio de chegada de 45 minutos)
- Bengo
- Cuanza Sul
- Zaire

## Contactos

- Telefone / WhatsApp: +244 933 220 976
- Email: h3icomercial@hotmail.com
- Endereo: Zona Econmica Especial, Via Expresso (Avenida Fidel de Castro), em frente  Angobest, Viana, Luanda, Angola

## Estrutura do site

O site  esttico (HTML, CSS e JavaScript), sem etapa de build.

```text
/
  index.html            Pgina inicial
  servicos.html         Servios
  frota.html            Frota e equipamentos
  fotos.html            Arquivo fotogrfico
  sobre.html            Sobre a empresa
  contacto.html         Contactos e pedido de oramento
  vercel.json           Configurao de URLs limpas para a Vercel
  assets/
    css/styles.css      Estilos
    js/main.js          Interaces
    img/                Fotografias, logtipos e mapa
    img/thumbs/         Miniaturas do arquivo fotogrfico
    fonts/              Tipografia local (Plus Jakarta Sans)
    docs/               Documentos para download
```

## Carta de apresentao

O site inclui uma carta de apresentao institucional em PDF:

- Ficheiro: `assets/docs/cartadeapresentacao.pdf`
- Disponvel para download no rodap e na faixa de contacto do site

## Execuo local

Como o site usa URLs limpas em produo (`/servicos`, `/frota`, etc.), o servidor local deve suportar essa resoluo. Em alternativa, pode abrir os ficheiros `.html` directamente.

Exemplo com Python (ficheiros directos):

```bash
python -m http.server 4173
```

Depois abrir:

- `http://127.0.0.1:4173/index.html`

Para simular URLs limpas localmente, use um servidor compatvel (por exemplo `npx serve .`).

## Publicao

O projecto est preparado para publicao esttica na Vercel. O ficheiro `vercel.json` activa `cleanUrls` para remover a extenso `.html` dos endereos pblicos.
