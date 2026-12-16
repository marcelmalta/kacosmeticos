---
name: retencao-novidades
description: >-
  Projeta, implementa e mantém mecânicas de retenção, recorrência e frescor na
  vitrine KA Cosméticos (index.html, style.css e produtos.js), incluindo seção
  de adicionados recentemente, badges automáticos de item novo, lista de
  favoritos e histórico de vistos recentemente em localStorage. Use esta skill
  quando o usuário pedir recursos para fazer visitantes voltarem ao site,
  destacar novidades ou evoluir filtros rápidos por categoria e preço. Não use
  para coletar produtos externos na Shopee (use curadoria-produtos) nem para
  auditorias gerais de segurança visual e CRO (use confianca-e-ux).
---

# Protocolo de Retenção, Recorrência e Frescor da Vitrine

Este protocolo guia a criação e manutenção de funcionalidades que fazem o visitante **sentir que a vitrine está sempre viva** e **voltar toda semana**, sem exigir login, senha ou banco de dados externo.

## 1. Princípio Zero-Cadastro (`localStorage` Resiliente)

Toda personalização do visitante roda 100% no navegador com degradação graciosa:

- Sempre envolva leituras e gravações de `window.localStorage` em `try / catch` para nunca quebrar em aba anônima ou WebViews restritas (como navegador interno do Instagram/TikTok).
- Preserve chaves versionadas com prefixo `kacosmeticos_`:
  - **Favoritos (já ativo):** `FAV_STORAGE_KEY = "kacosmeticos_favs_v1"` (array JSON de `id`s).
  - **Vistos recentemente (padrão oficial):** `RECENT_STORAGE_KEY = "kacosmeticos_recent_v1"` (array JSON ordenado do mais recente ao mais antigo, limite máximo de `12` IDs únicos).
  - **Última visita (opcional para contador de novidades):** `LAST_VISIT_KEY = "kacosmeticos_last_visit_v1"` (timestamp ISO/ms).

## 2. Badges Automáticos de `"✨ Novo"` e Seção de Novidades

Ao implementar ou ajustar indicadores de frescor em `index.html`, `style.css` e `produtos.js`:

### A. Regra de Detecção de Produto Novo (`ehProdutoNovo`)
Um produto deve ser considerado **Novo** sem depender de manutenção manual diária:
1. Se `produto.novo === true`, retorna `true`.
2. Se `produto.adicionadoEm` existir (formato `"YYYY-MM-DD"`), calcule a diferença em relação à data local atual: considere **Novo** quando adicionado nos **últimos 7 dias** (`0 <= dias <= 7`).
3. **Fallback compatível com itens legados:** enquanto nem todos os objetos de `PRODUTOS` tiverem `adicionadoEm`, permita tratar os últimos `N` itens adicionados ao final de `PRODUTOS` (ex.: últimos 8 a 12 itens) como recentes na ordenação `"Mais recentes"`, sem alterar IDs existentes.

### B. Exibição Visual sem Poluição
- **Badge no card (`.badge-novo`):** pílula compacta em tom Ameixa/Rose Gold (`✨ Novo`) posicionada sem sobrepor o botão de favorito `.card-fav-btn` nem o selo `.card-media-pet` (ex.: canto inferior esquerdo da `.card-media` ou integrado ao topo).
- **Seção / Filtro "Novidades / Adicionados recentemente":**
  - Adicione pílula `🆕 Novidades` (`data-rail="novidades"`) no `#discoveryRail` (com badge numérico opcional de itens novos) **e/ou** uma faixa horizontal compacta `#newArrivalsSection` para destacar os lançamentos da semana.
  - Adicione a opção `<option value="recentes">🆕 Mais Recentes</option>` em `#sortSelect`, ordenando por `adicionadoEm` decrescente (e índice reverso em `PRODUTOS` como desempate).

## 3. Lista de Favoritos Persistida (`❤️ Salvos`)

Ao evoluir o sistema de favoritos existente em `index.html`:

- Mantenha a sincronia instantânea entre todos os pontos da UI via `alternarFavorito(produtoId)`:
  - Botão `.card-fav-btn` no grid e nos clones do carrossel (`data-fav-id`).
  - Botão `#modalFavBtn` dentro do `#productModal` aberto.
  - Contador `#favCountBadge` na aba `#favRailBtn` (`❤️ Salvos`) do `#discoveryRail`.
  - Feedback leve via `mostrarToast()` em `#uiToast`.
- Se `state.apenasFavoritos` estiver ativo e a lista ficar vazia ou um ID antigo sair do catálogo, filtre apenas IDs existentes em `listaProdutos` para que `#favCountBadge` reflita sempre a contagem real disponível.

## 4. Histórico de "Vistos Recentemente"

Ao implementar ou manter a seção de produtos visitados pelo cliente:

1. **Momento de registro (`registrarVistoRecente(produtoId)`):**
   - Chame automaticamente dentro de `abrirModal(produto)` e no clique de saída em `.card-btn`.
   - Remova `produtoId` caso já exista no array, insira no índice `0` (`unshift`) e corte em `slice(0, 12)`.
2. **Posicionamento inteligente na página:**
   - Renderize a faixa **"👀 Vistos recentemente"** (`#recentlyViewedSection`) de forma enxuta (trilho horizontal de cards compactos com botão discreto *"Limpar histórico"*), posicionada **abaixo do destaque principal ou antes do rodapé** para nunca empurrar as ofertas principais para baixo da dobra inicial.
   - Se o usuário ainda não tiver itens vistos (`0` itens válidos), mantenha a seção com `hidden = true`.

## 5. Filtros Rápidos por Categoria e Faixa de Preço

Para maximizar descoberta em 1 toque no mobile:

- Mantenha total sincronia entre `#quickShortcuts` (`+50% OFF`, `Até R$ 25`, `Até R$ 50`, `+10 mil vendidos`, `🎲 Surpresa`), `#discoveryRail` (categorias + `Novidades` + `Salvos`) e os `<select>` (`#categorySelect`, `#priceSelect`, `#sortSelect`).
- **Exclusividade mútua de tetos de preço:** ativar `ate25` desativa `ate50` (e vice-versa), sincronizando visualmente `.is-active`.
- **Reset limpo (`resetarFiltros`):** qualquer novo estado de filtro (como `state.apenasNovidades`) DEVE ser incluído na checagem `filtroAtivo` (para exibir `#resetFiltersBtn` e `#shortcutClearBtn`) e zerado em `resetarFiltros()` e nos chips de `#emptySuggestions`.

## 6. Checklist de Verificação

1. Recarregue a página (`F5`) e confirme que **Favoritos** e **Vistos recentemente** permanecem intactos via `localStorage`.
2. Teste clicar em `Limpar` (`#resetFiltersBtn` / `#shortcutClearBtn`) e confirme que todos os filtros retornam ao estado inicial com os `135+` produtos visíveis.
3. Confirme que `python verificar_duplicados.py` continua passando com `Duplicados: 0` e atualize `?v=N` nos assets alterados em `index.html`.
