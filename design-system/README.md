# PetNexo Design System v0.1 (provisório)

Minimalista, inspirado na lógica de um DS tipo Helios (tokens → componentes → padrões), sem copiá-lo. A paleta neutra + azul vem da referência Henlo Pets.

## Princípios
1. **90% neutro.** Azul `#0057ff` = ação. Caramelo-ração `#c98a4b` = afeto (curtir, memórias).
2. **Tudo interativo é pílula** (`--r-pill`), mínimo 44px de altura.
3. **Blur só sobre conteúdo** (mídia, mapa, feed): tabbar, marcações, cartões flutuantes.
4. **Motivos pet com parcimônia:** patinha = curtir/pets, ração = loader e detalhe. Nunca decorar por decorar.
5. **Privacidade visível:** todo conteúdo mostra seu badge (Público / Somente eu).
6. Acessível: contraste AA, foco visível, `prefers-reduced-motion`, dark mode automático.

## Arquivos
- `tokens.css` — cores, tipografia, espaço, raios, sombras, blur, movimento.
- `components.css` — pill, chip, badge, card, glass, input, avatar, paw-btn, kibble-loader, skeleton, tabbar.
- `index.html` — vitrine de tudo isso.

## Pendências
- Confirmar o que é "Helios" na sua referência (link/arquivo) para alinhar melhor.
- Nome/marca final, ícones definitivos, fonte (Inter licenciada via Google Fonts ou local).
