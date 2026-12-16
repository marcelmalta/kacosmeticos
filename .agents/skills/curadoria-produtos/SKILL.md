---
name: curadoria-produtos
description: >-
  Pesquisa, formata, valida e adiciona novos produtos afiliados ao catálogo
  produtos.js da vitrine KA Cosméticos. Use esta skill sempre que o usuário
  pedir para pesquisar, cadastrar, importar, revisar ou atualizar produtos,
  ofertas, fotos, descrições de benefícios ou links de afiliado no catálogo.
  Não use para auditar layout, CSS ou conversão da página (use confianca-e-ux)
  nem para criar funcionalidades de favoritos, histórico ou seções de novidades
  em index.html (use retencao-novidades).
---

# Protocolo de Curadoria e Cadastro de Produtos

Siga este procedimento passo a passo sempre que adicionar ou revisar itens em `produtos.js`, mantendo o catálogo limpo, confiável, escaneável e livre de duplicatas.

## 1. Preparação e Leitura do Catálogo Atual

1. Leia o final de `produtos.js` para verificar a estrutura vigente de `const PRODUTOS = [...]` e os itens já cadastrados.
2. Enquadre cada item estritamente em uma das **6 categorias oficiais** mapeadas em `CATEGORIA_CONFIG` dentro de `index.html`:
   - `"Maquiagem"`
   - `"Skincare"`
   - `"Cabelos"`
   - `"Perfumaria"`
   - `"Corpo & Banho"`
   - `"Acessórios"`
3. Se a coleta vier do portal Shopee Afiliados (`https://affiliate.shopee.com.br/offer/product_offer`):
   - Confirme no cabeçalho a sessão da afiliada titular (**Keyla Alice**).
   - Opere diretamente na grade da listagem usando checkboxes e **"Obter Link em Massa"** (evitando abrir subpáginas individuais que acionam rate-limit).
   - **Segurança:** jamais tente resolver ou contornar CAPTCHAs (`verify/captcha`); se aparecer verificação, pause, salve os itens já coletados e peça ao usuário para liberar a aba.
   - Nunca invente `precoAntigo`, notas ou volume de vendas que não estejam confirmados na oferta.

## 2. Padrão Editorial Obrigatório do Produto

Cada objeto adicionado a `PRODUTOS` em `produtos.js` deve cumprir todos os critérios abaixo:

### A. Identificador Limpo (`id`)
- Slug único em `kebab-case`, minúsculo, sem acentos ou caracteres especiais (ex.: `"serum-principia-niacinamida-nc10"`).
- Esse `id` gera automaticamente o link direto compartilhável do modal (`?p=<id>`).

### B. Título Limpo e Escaneável (`nome`)
- Estrutura recomendada (55 a 85 caracteres): **[Produto + Marca] + [Principal Ativo ou Efeito] + [Volume/Quantidade]**.
- Remova códigos internos de anúncio (`HB050`, `ANA1108`, `[ENVIO IMEDIATO]`, `PROMOÇÃO`), excesso de barras/emojis e palavras inteiras em `CAPS LOCK`.
- Exemplo ruim: `"OFERTA!! KIT 3 GLOSS BOCAO MELU/RUBY ROSE ENVIO HOJE REF992"`
- Exemplo correto: `"Kit 3 Gloss Labial Efeito Volumão com Ácido Hialurônico — Ruby Rose"`

### C. Destaque do Benefício Real (`detalhes`)
Preencha os 3 campos focando na dúvida real de compra e na transformação prática para o cliente (sem promessas milagrosas):
- `tamanhoLabel` e `tamanho`: volume, peso líquido, dimensões ou itens exatos inclusos no kit.
- `materialLabel` e `material`: ativos principais, família olfativa, textura, FPS ou indicação de pele/cabelo.
- `beneficio`: frase direta explicando **o resultado prático no dia a dia** (ex.: *"Controla a oleosidade por até 10h sem deixar resíduo branco antes da maquiagem"*).

### D. Imagens Nítidas e Bem Enquadradas (`imagens`)
- Sempre forneça um array `imagens: ["url1", "url2", ...]`.
- Quando o anúncio oferecer **2 ou mais fotos boas** (produto + textura/antes-depois/kit aberto), inclua de 2 a 4 URLs: `index.html` ativa automaticamente o **carrossel de pontos no card** e a **galeria com miniaturas e swipe no modal**.
- Use imagens quadradas (`1:1`) de alta resolução da CDN (`susercontent.com` sem sufixo `_tn`, ou arquivo local em `img/`), pois `.card-media img` renderiza em `aspect-ratio: 1 / 1` com `object-fit: cover`.

### E. Indicação Clara da Loja e Validação do Link de Afiliado
- **Modo Shopee direto:** preencha `linkShopee` com o shortlink oficial gerado na conta da afiliada (`https://s.shopee.com.br/...`). Nunca deixe `"https://shopee.com.br"` genérico em produção.
- **Modo multi-loja / comparativo (opcional):** use o array `ofertas` com chaves suportadas por `LOJAS_CONFIG` (`"shopee"`, `"mercadolivre"`, `"amazon"`):
  ```js
  ofertas: [
    { loja: "shopee", preco: 24.90, link: "https://s.shopee.com.br/..." },
    { loja: "mercadolivre", preco: 29.90, link: "https://meli.la/...", selo: "Envio Full" }
  ]
  ```
- Valide formato numérico positivo em `precoAtual` (ponto decimal, ex.: `24.90`) e inteiro em `desconto` (ex.: `65` para `65% OFF`; itens com `desconto >= 50` entram automaticamente no carrossel `#hotDealsSection`).

### F. Registro de Data e Tag de Item Novo (Frescor)
- Inclua sempre `adicionadoEm: "YYYY-MM-DD"` com a data real de cadastro (ex.: `"2026-12-16"`).
- Opcionalmente adicione `novo: true` quando o usuário quiser forçar destaque manual de lançamento, mantendo total retrocompatibilidade com itens antigos do catálogo.

## 3. Template de Referência para `produtos.js`

```js
  {
    id: "protetor-solar-anasol-clareador-fps90-60g",
    nome: "Protetor Solar Facial Anasol Clareador FPS 90 Toque Seco Oil-Free 60g",
    categoria: "Skincare",
    subcategoria: "Proteção Solar",
    adicionadoEm: "2026-12-16",
    imagens: [
      "https://down-bs-br.img.susercontent.com/exemplo-foto-1.webp",
      "https://down-bs-br.img.susercontent.com/exemplo-foto-2.webp"
    ],
    precoAtual: 49.90,
    desconto: 57,
    nota: 4.9,
    vendas: "+3 mil vendidos",
    linkShopee: "https://s.shopee.com.br/CODIGO_VALIDO",
    detalhes: {
      tamanhoLabel: "Peso líquido",
      tamanho: "Bisnaga de 60g (20% mais produto que embalagens comuns de 50g).",
      materialLabel: "Ativos e textura",
      material: "FPS 90 UVA/UVB com Niacinamida clareadora e Aloe Vera em toque seco.",
      beneficio: "Bloqueio solar máximo que previne e auxilia a clarear manchas sem pesar na pele."
    }
  }
```

## 4. Validação Pós-Cadastro Obrigatória

Antes de encerrar a tarefa ou criar commit:

1. **Auditoria anti-duplicidade:** execute no terminal:
   ```powershell
   python verificar_duplicados.py
   ```
   O resultado DEVE exibir `Duplicados: 0` e `OK: Nenhum produto duplicado encontrado!`. Se apontar colisão de ID, link, hash de foto ou similaridade Jaccard `>= 0.78`, remova ou substitua o item duplicado.
2. **Cache-busting do catálogo:** em `index.html`, incremente o número da versão em `<script src="produtos.js?v=N"></script>` para que visitantes no celular recebam os novos produtos imediatamente.
