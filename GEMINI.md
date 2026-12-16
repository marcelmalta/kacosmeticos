# DNA do Projeto — KA Cosméticos

Este repositório é um **site estático de curadoria de produtos encontrados na internet, monetizado por links oficiais de afiliado** (foco principal em cosméticos e beleza na Shopee, com suporte nativo multi-loja em `ofertas`).

## Arquitetura Real do Workspace

- `index.html`: Vitrine SPA Vanilla JS (busca em tempo real, filtros 1-toque, carrossel `+50% OFF`, favoritos em `localStorage`, modal com rota direta `?p=<id>`, deduplicação em runtime e efeito `Dock-Zoom`).
- `style.css`: Design system Mobile-First (identidade Ameixa & Rose Gold aliada ao visual oficial da Shopee `#ee4d2d`, grade responsiva compacta de 2 a 7 colunas e animações spring).
- `produtos.js`: Catálogo `const PRODUTOS = [...]` com fotos, preços, descontos, avaliações, benefícios e links curtos de afiliada (`https://s.shopee.com.br/...`).
- `verificar_duplicados.py`: Auditoria CLI Python anti-duplicidade (ID, link, hash da imagem e similaridade de título).
- `.htaccess` e `img/`: Cache otimizado (Apache/LiteSpeed) e pasta de imagens locais opcionais.

## Os 3 Pilares Obrigatórios

Toda alteração de código, texto, catálogo ou design DEVE priorizar estes 3 pilares:

1. **Prazer de Navegação (UX Rápida, Limpa e Mobile-First)**
   - Manter carregamento instantâneo em HTML/CSS/JS puro (zero frameworks pesados ou bloqueio de renderização).
   - Garantir toque fluido a 60fps no celular, busca e filtros síncronos sem reload, cards compactos legíveis e respeito a `prefers-reduced-motion`.

2. **Segurança Percebida (Transparência Total no Clique)**
   - O visitante nunca deve desconfiar de golpe, vírus ou cobrança oculta: deixar explícito que somos uma vitrine oficial de afiliados e que a compra ocorre 100% no site/app oficial da loja.
   - Preservar os avisos `.shopee-trust-strip`, `.modal-security-box` e `.footer-affiliate-notice`, botões nomeando claramente a loja de destino (`Comprar na Shopee ↗` / `Ir p/ Shopee ↗`) e zero pop-ups agressivos ou aparência de spam.

3. **Frescor Contínuo (Site Vivo e Sempre Atualizado)**
   - Evidenciar curadoria ativa com novidades frequentes, contadores reais, metadados de inclusão (`adicionadoEm`) e destaques dinâmicos de ofertas.
   - Sempre incrementar o parâmetro `?v=N` em `index.html` ao alterar `style.css` ou `produtos.js` para entrega imediata no celular.

## Regras de Ouro de Manutenção

- **Nunca quebre contratos existentes:** preserve o formato dos itens em `PRODUTOS`, os deep-links `?p=<id>` e a chave `kacosmeticos_favs_v1` do `localStorage`.
- **Zero produtos repetidos:** execute `python verificar_duplicados.py` antes de concluir qualquer adição ou edição em `produtos.js`.
- **Skills locais:** consulte `.agents/skills/` para protocolos de `curadoria-produtos`, `confianca-e-ux` e `retencao-novidades`.
