# PetNexo

Rede social de demonstração para pets e seus tutores: feed, stories, diário privado de saúde, perfis de tutores e de pets, comunidades, encontros, alerta de pet desaparecido com mapa e painel veterinário.

**Demo:** https://gabrielkopi.github.io/petnexo/

## O que dá para testar

- **Hoje:** feed com carregamento contínuo, dois toques para curtir (patinha), stories, comentários, salvar e denunciar. Toque na etiqueta da foto para ver os produtos marcados.
- **Descobrir:** busca por pet, tutor, raça ou lugar (tecla `/`), filtros por espécie, pessoas, comunidades e encontros.
- **Publicar:** escolha pet, foto, legenda, local aproximado, produto marcado e quem vê. Anúncios de venda de animais são barrados.
- **Diário privado:** lembretes, gráfico de peso, linha do tempo, novo registro e acesso temporário com link/QR, contagem regressiva e revogação.
- **Pet desaparecido:** mapa (OpenStreetMap) com área aproximada, avistamentos, "Avistei" e "Estou com ele" com captura pela câmera.
- **Perfil e Ajustes:** pets, publicações, memórias, ver como visitante, visibilidade por pet, espécies ocultas, modo escuro e exportação dos dados.

## Conteúdo

29 pessoas, 43 pets (cães, gatos, coelhos, roedores, aves, serpente, répteis, anfíbio, peixes, cavalos e mini pig) e 46 publicações. **Pessoas, marcas, lojas e números de CRMV são fictícios.** Fotos do [Unsplash](https://unsplash.com) (Licença Unsplash). Ícones [Lucide](https://lucide.dev) (ISC). Mapa © [OpenStreetMap](https://www.openstreetmap.org/copyright) via [Leaflet](https://leafletjs.com).

## Rodar localmente

```bash
python -m http.server 5182 --directory app
```

Abra http://localhost:5182. Os dados ficam só no navegador (`localStorage`).

## Estrutura

```
app/              o app (HTML, CSS e JS puros, sem build)
  data.js         dados base de demonstração
  data-more.js    expansão de pessoas, espécies e posts
  app.js          rotas, telas, interações
  styles.css      tokens e componentes
  layout.css      layout refinado, mapa, modo escuro
design-system/    primeira versão dos tokens e componentes
```
