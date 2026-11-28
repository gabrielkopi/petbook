# PetBook

Rede social de demonstração para pets de qualquer espécie, seus tutores e quem ama bichos. Versão de teste para mostrar a ideia e colher opinião.

- **App:** `app/`
- **Apresentação da ideia:** `apresentacao/`

## Subir no seu servidor

Copie para o servidor só isto (qualquer hospedagem de arquivos estáticos serve, sem banco nem backend):

```
index.html        redireciona para app/
app/              o app inteiro (≈ 5 MB com as fotos locais)
apresentacao/     a apresentação
```

Não precisa subir: as fotos originais `*-unsplash.jpg` da raiz (já estão reduzidas em `app/img/u/`), `.git/`, `.claude/` e `design-system/`. Os links de convite e o QR usam automaticamente o endereço onde o app estiver hospedado. Use HTTPS para a câmera e o compartilhamento funcionarem no celular.

Dependências externas que continuam on-line: fotos do Unsplash, vídeos do Mixkit, mapa do OpenStreetMap e a fonte Inter (sem ela, cai na fonte do sistema).

## Para quem vai testar

1. Abra o endereço do app no celular ou no computador.
2. Na primeira vez, crie seu perfil: nome, foto, seus pets (qualquer espécie, inclusive "Outro"), o que quer ver e privacidade. Ou toque em "Ver demonstração".
3. Publique uma foto pelo botão **+** e veja a comunidade reagir.
4. Mande sua opinião em **Ajustes › Enviar feedback**.

> Versão de teste sem servidor: perfis, posts e mensagens ficam **só no aparelho de cada pessoa**. Ninguém vê o perfil de outro testador ainda. Pessoas, marcas, lojas e números de CRMV são fictícios.

## O que dá para testar

- **Hoje:** feed contínuo, stories em sequência (toque para avançar, segure para pausar), reações (patinha, 😂, 😍, 😮, 😢), comentários, republicar, enviar para alguém, salvar, marcações de produto e alerta de pet perdido.
- **Publicar:** foto da galeria ou câmera (reduzida no próprio aparelho), legenda, local aproximado, produto marcado e quem vê. Depois de publicar, curtidas e comentários simulados chegam como notificação em pílula no topo.
- **Mensagens:** conversas privadas com respostas simuladas, envio de posts e fotos.
- **Quero ter um pet:** teste de rotina com sugestões explicadas e grau de incerteza, biblioteca com 315 raças e espécies, lista "Quero ter" e chat com o Guia (bot) que faz o teste em forma de conversa e envia o resultado para outros chats.
- **Veterinários:** perfis verificados fictícios, conversa com aviso de que orientação geral não substitui consulta, painel de pedidos de ajuda.
- **Risadas:** vídeos e fotos engraçadas.
- **Diário privado:** vacinas, peso, sintomas, linha do tempo e acesso temporário com QR que expira e pode ser revogado.
- **Pet desaparecido:** mapa (OpenStreetMap) com área aproximada e avistamentos.
- **Ajustes:** editar perfil, vários perfis no mesmo aparelho, convidar pessoas (link, QR, WhatsApp), feedback, privacidade por pet, espécies ocultas (fobias), tema claro/escuro/automático, intensidade do vidro (blur), tamanho do texto, reduzir movimento, exportar e apagar dados.

## Créditos

Fotos do [Unsplash](https://unsplash.com) (Licença Unsplash), inclusive as escolhidas em `app/img/u/`. Vídeos de bancos gratuitos indicados em `app/data-media.js`. Ícones [Lucide](https://lucide.dev) (ISC). Mapa © [OpenStreetMap](https://www.openstreetmap.org/copyright) via [Leaflet](https://leafletjs.com). QR por qrcode-generator (MIT).

## Rodar localmente

```bash
python -m http.server 5182 --directory app
```

## Estrutura

```
app/
  data.js, data-more.js   pessoas, pets, posts, produtos (demonstração)
  data-breeds.js          biblioteca de raças e espécies
  data-media.js           vídeos e fotos extras
  app.js                  rotas, feed, perfis, diário, mapa
  features.js             reações, chat, veterinários, cadastro, ajustes, convites
  guide.js                Guia "Quero ter um pet"
  styles.css, layout.css, features.css
apresentacao/             apresentação da ideia
design-system/            primeira versão dos tokens
```
