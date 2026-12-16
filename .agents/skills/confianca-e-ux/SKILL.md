---
name: confianca-e-ux
description: >-
  Audita e aprimora a interface, usabilidade Mobile-First, segurança percebida
  e conversão (CRO) da vitrine KA Cosméticos em index.html e style.css, com
  verificação visual real no navegador. Use esta skill quando o usuário pedir
  para revisar ou melhorar layout, cards, botões de compra, sinais de
  confiança, responsividade mobile, velocidade de busca/filtros ou animações.
  Não use para pesquisar ou cadastrar lotes de produtos em produtos.js (use
  curadoria-produtos) nem para criar listas de favoritos, vistos recentemente
  ou seção de novidades (use retencao-novidades).
---

# Protocolo de Auditoria de Confiança, UX Mobile-First e CRO

Use este protocolo para auditar e evoluir `index.html` e `style.css`. Toda melhoria visual deve reforçar **Prazer de Navegação** e **Segurança Percebida**, sem descaracterizar a familiaridade com a loja oficial de destino.

## 1. Auditoria no Código (`index.html` e `style.css`)

Verifique sistematicamente os 6 pontos abaixo antes e depois de qualquer edição de UI:

### A. Clareza dos Botões de Ação (Destino Seguro Explícito)
- Todo botão de saída externa (`.card-btn`, `#modalBuyBtn`, `.offer-go-btn`) deve nomear explicitamente a plataforma oficial de destino:
  - Card desktop (`.btn-label-full`): `"Comprar na Shopee ↗"` (ou `"Ver oferta no ML ↗"` / `"Ver oferta na Amazon ↗"`).
  - Card mobile compacto (`.btn-label-short`): `"Ir p/ Shopee ↗"` — nunca textos vagos como `"Clique aqui"` ou `"Baixar"`.
  - Modal (`#modalBuyText`): `"Pegar oferta na Shopee (-XX%)"`.
- Todos os links externos devem manter `target="_blank"` e `rel="noopener noreferrer"`.

### B. Sinais de Confiança e Transparência de Afiliado
Confirme que os 4 pontos de segurança permanecem visíveis, legíveis e honestos:
1. **Topo (`.shopee-trust-strip`):** selo `.trust-shield-pill` (*"Afiliada Oficial Shopee"*) + aviso claro de compra 100% no app/site oficial com Garantia Shopee.
2. **Cards (`.product-card`):** cabeçalho oficial `.card-store-banner` com ícone SVG da loja, selo `.shopee-indicado` alinhado à nota real `★` (`.rating-pill`) e volume de vendas (`.card-sales`).
3. **Modal (`.modal-security-box`):** caixa verde de verificação abaixo do CTA confirmando redirecionamento seguro para `shopee.com.br`.
4. **Rodapé (`.footer-affiliate-notice`):** aviso transparente de participação no Programa Oficial de Afiliados Shopee Brasil, deixando claro que o site não pede senha nem cobra valores.

### C. Ausência Total de Poluição Visual ou Cara de Spam
- **Proibido introduzir:** pop-ups bloqueantes, modais automáticos de captura, cronômetros falsos de escassez, banners piscantes, alertas sonoros ou cores neon fora da paleta (`--brand-dark`, `--brand-gold`, `--shopee`).
- Evite duplicar a mesma informação de forma ruidosa no card compacto: mantenha hierarquia limpa (**Foto 1:1 → Título 2 linhas → Indicado + Nota + Vendas → Preço + % OFF → Botão da Loja**).

### D. Fluidez no Toque Mobile e Ergonomia
- Garanta `touch-action: manipulation` nos elementos interativos para eliminar atraso de 300ms no toque.
- Nenhum elemento pode gerar rolagem horizontal acidental no `body` em telas de `320px` a `430px`.
- Trilhos horizontais (`#quickShortcuts`, `#discoveryRail`, `.carousel-track`) devem ter rolagem nativa suave (`-webkit-overflow-scrolling: touch; scrollbar-width: none`).
- No mobile (`scroll`), o `.site-header.is-compact` deve continuar recolhendo suavemente sem saltar nem esconder a barra de busca quando focada.

### E. Velocidade de Busca e Filtros
- A filtragem em `filtrarProdutos()` e `renderizarVitrine()` deve permanecer **100% síncrona e instantânea** a cada tecla em `#searchInput` ou toque em `#quickShortcuts`, `#discoveryRail`, `#categorySelect`, `#priceSelect` e `#sortSelect`.
- Utilize `DocumentFragment` ao montar listas no DOM e limpe intervalos anteriores via `limparTimersVitrine()` para evitar vazamento de memória.

### F. Feedback Visual nos Cards (`Dock-Zoom` sem Cortes)
- Ao passar o mouse (`@media (hover: hover) { .product-card:hover }`) ou deslizar o dedo no celular (`.product-card.is-touch-zoom`), o card deve elevar-se com curva spring (`cubic-bezier(0.22, 1.34, 0.36, 1)`), `z-index: 35` e borda/sombra Shopee.
- **Prevenção de clipping:**
  - Não use `content-visibility: auto` em `.product-card` (pois `contain: paint` corta sombras e trava `z-index`).
  - Mantenha o padding interno compensado por margem negativa em `.carousel-track` (`padding: 11px 7px 14px; margin: -9px -5px -11px;` no mobile e `15px 11px 19px` no desktop) e `ajustarOrigemZoomCard(card)` (`left center` / `right center` nas bordas da viewport).
- Respeite sempre `@media (prefers-reduced-motion: reduce)` desativando loops automáticos para usuários sensíveis a movimento.

## 2. Protocolo de Teste Visual no Navegador (`/browser`)

Nunca dê uma mudança visual por encerrada apenas lendo código. Execute validação real:

1. **Suba o servidor estático local** (caso não esteja rodando; no Windows use `BypassSandbox: true` e `IsDaemon: true` para que o navegador alcance a porta local):
   ```powershell
   python -m http.server 8080 --bind 127.0.0.1
   ```
2. **Inspecione com o subagente `browser`** (ou oriente o usuário que também pode acionar `/browser`) acessando `http://127.0.0.1:8080/`:
   - **Teste Mobile (~390×844):** verifique legibilidade das 3 colunas de cards, faixa `.shopee-trust-strip`, toque em categoria no `#discoveryRail` e abertura do modal `#productModal`.
   - **Teste Desktop (~1366×800):** verifique a grade de 7 colunas, o hover `Dock-Zoom` sem corte nas bordas do `.carousel-track`, busca instantânea com `/` e link direto `?p=<id>`.
3. **Cache-busting de estilos:** sempre que editar `style.css`, incremente a versão em `<link rel="stylesheet" href="style.css?v=N">` no `index.html`.
