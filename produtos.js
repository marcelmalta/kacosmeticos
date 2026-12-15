/**
 * ============================================================================
 * CATÁLOGO DE PRODUTOS — KA COSMÉTICOS (Keyla Alice) ✨💄
 * ============================================================================
 * Todos os links abaixo (https://s.shopee.com.br/...) foram gerados na conta
 * oficial Shopee Afiliados de Keyla Alice.
 *
 * COMO ADICIONAR UM NOVO COSMÉTICO:
 * 1. Copie um bloco { ... } abaixo e cole na lista (separado por vírgula).
 * 2. Escolha um "id" único, curto, em minúsculas e sem espaços ou acentos
 *    (ex: "gloss-franciny-liphoney"). Link direto: seusite.com/?p=gloss-franciny-liphoney
 * 3. Em "categoria", use exatamente uma destas 6 opções:
 *    - "Maquiagem"
 *    - "Skincare"
 *    - "Cabelos"
 *    - "Perfumaria"
 *    - "Corpo & Banho"
 *    - "Acessórios"
 * 4. Em "imagens", coloque uma lista ["link1", ...] com a foto do produto na Shopee.
 * 5. Informe "precoAtual", "desconto" (porcentagem OFF exibida na Shopee, opcional)
 *    ou "precoAntigo", e cole seu link curto em "linkShopee".
 * ============================================================================
 */

const PRODUTOS = [
  // ==================== MAQUIAGEM ====================
  {
    id: "gloss-labial-franciny-liphoney",
    nome: "Gloss Labial Franciny Ehlke LipHoney Hidratante Brilho Espelhado 5g",
    categoria: "Maquiagem",
    subcategoria: "Lábios",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-81z1k-mfl9c0wmrn5x50.webp"
    ],
    precoAtual: 20.99,
    desconto: 69,
    nota: 4.9,
    vendas: "+10 mil vendidos",
    linkShopee: "https://s.shopee.com.br/6L6kgtAYHw",
    detalhes: {
      tamanhoLabel: "Peso líquido",
      tamanho: "Embalagem de 5g com aplicador anatômico macio.",
      materialLabel: "Acabamento",
      material: "Brilho espelhado com extrato de mel e textura confortável sem grudar.",
      beneficio: "Hidrata intensamente, realça os lábios e pode ser usado sozinho ou por cima do batom."
    }
  },
  {
    id: "gloss-volumao-acido-hialuronico-miss-lary",
    nome: "Gloss Labial Efeito Volumão Bocão com Ácido Hialurônico — Miss Lary",
    categoria: "Maquiagem",
    subcategoria: "Lábios",
    imagens: [
      "https://down-zl-br.img.susercontent.com/sg-11134201-7rd6i-luzqae0c752se6.webp"
    ],
    precoAtual: 13.87,
    desconto: 45,
    nota: 4.7,
    vendas: "+50 mil vendidos",
    linkShopee: "https://s.shopee.com.br/BW7LYgpMk",
    detalhes: {
      tamanhoLabel: "Apresentação",
      tamanho: "Frasco compacto fácil de levar na bolsa para retoques ao longo do dia.",
      materialLabel: "Ativo principal",
      material: "Enriquecido com Ácido Hialurônico hidratante de alto desempenho.",
      beneficio: "Proporciona efeito plump imediato de lábios preenchidos, macios e luminosos."
    }
  },
  {
    id: "mascara-cilios-melu-ruby-rose-peel-off",
    nome: "Máscara de Cílios Melu by Ruby Rose Rímel Peel Off Alta Fixação 14,5g",
    categoria: "Maquiagem",
    subcategoria: "Olhos",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-7r98o-m36oq3afyevv79.webp"
    ],
    precoAtual: 11.99,
    nota: 4.9,
    vendas: "+20 mil vendidos",
    linkShopee: "https://s.shopee.com.br/9AQw3uIIHY",
    detalhes: {
      tamanhoLabel: "Peso líquido",
      tamanho: "14,5g — disponível nas versões Like It (super volume), Challenge e Selfie.",
      materialLabel: "Tecnologia",
      material: "Fórmula Peel Off resistente ao suor que sai em peliculazinhas no banho sem borrar.",
      beneficio: "Alonga, curva e define fio a fio sem formar grumos e sem efeito panda."
    }
  },
  {
    id: "lapis-olhos-carbon-black-ruby-rose",
    nome: "Lápis para Olhos Delineador à Prova d'Água Carbon Black Preto — Ruby Rose",
    categoria: "Maquiagem",
    subcategoria: "Olhos",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134201-820lh-mqy99jft3u2s24.webp"
    ],
    precoAtual: 12.98,
    nota: 4.8,
    vendas: "+30 mil vendidos",
    linkShopee: "https://s.shopee.com.br/80Eyfptptv",
    detalhes: {
      tamanhoLabel: "Modelo",
      tamanho: "Lápis HB050 Carbon Black de alta pigmentação preta desde o primeiro traço.",
      materialLabel: "Durabilidade",
      material: "Textura macia para esfumar ou usar na linha d'água, resistente à água.",
      beneficio: "Olhar marcante o dia inteiro sem escorrer nem carimbar a pálpebra."
    }
  },

  // ==================== SKINCARE ====================
  {
    id: "beauty-of-joseon-revive-eye-serum",
    nome: "Beauty of Joseon Revive Eye Serum Ginseng + Retinal Área dos Olhos",
    categoria: "Skincare",
    subcategoria: "Área dos Olhos",
    imagens: [
      "https://down-zl-br.img.susercontent.com/sg-11134207-8259u-mrqkxrp0z85if5.webp"
    ],
    precoAtual: 38.97,
    desconto: 80,
    nota: 5.0,
    vendas: "+40 mil vendidos",
    linkShopee: "https://s.shopee.com.br/4B2G7Blc1C",
    detalhes: {
      tamanhoLabel: "Variações",
      tamanho: "Opções de 10ml (travel size) e 30ml com válvula pump higiênica.",
      materialLabel: "Fórmula K-Beauty",
      material: "Extrato de Raiz de Ginseng (10%) + Retinal Lipossomal (2%) suave para pele sensível.",
      beneficio: "Suaviza linhas finas, bolsas e olheiras, devolvendo firmeza ao contorno dos olhos."
    }
  },
  {
    id: "protetor-solar-hidrabene-clareador-fps70",
    nome: "Hidrabene Protetor Solar Facial Clareador Antimanchas Toque Seco FPS 70",
    categoria: "Skincare",
    subcategoria: "Proteção Solar",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-820m1-mvp0dwbg6jgg0a.webp"
    ],
    precoAtual: 39.90,
    desconto: 33,
    nota: 4.9,
    vendas: "+100 mil vendidos",
    linkShopee: "https://s.shopee.com.br/2qWsWjYbl9",
    detalhes: {
      tamanhoLabel: "Uso diário",
      tamanho: "Embalagem facial prática com altíssima proteção FPS 70 UVA/UVB.",
      materialLabel: "Ativos",
      material: "Niacinamida clareadora, textura oil-free não comedogênica e dermatologicamente testada.",
      beneficio: "Protege contra o sol e luz visível enquanto auxilia a clarear manchas solares e de acne."
    }
  },
  {
    id: "principia-gel-limpeza-suave-gl02",
    nome: "Principia Gel de Limpeza Facial Suave GL-02 com Glicerina e PCA Sódico 200g",
    categoria: "Skincare",
    subcategoria: "Limpeza Facial",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-81z1k-mfvjjhfmqcjp5b.webp"
    ],
    precoAtual: 39.13,
    desconto: 9,
    nota: 4.9,
    vendas: "+70 mil vendidos",
    linkShopee: "https://s.shopee.com.br/80EygEO5A3",
    detalhes: {
      tamanhoLabel: "Volume",
      tamanho: "Frasco pump de 200g com alto rendimento para rotina diurna e noturna.",
      materialLabel: "Indicação",
      material: "Sem sulfatos, parabenos ou fragrância — ideal até para peles sensíveis.",
      beneficio: "Limpa impurezas e maquiagem leve mantendo a hidratação natural sem repuxar."
    }
  },
  {
    id: "kit-hidrabene-clareador-facial-3-itens",
    nome: "Kit Skincare Hidrabene Clareador Facial: Sabonete + Protetor FPS 70 + Sérum Multicorretivo",
    categoria: "Skincare",
    subcategoria: "Rotina Completa",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-820m8-mvoyqqp7u5tt80.webp"
    ],
    precoAtual: 79.90,
    desconto: 38,
    nota: 4.9,
    vendas: "+60 mil vendidos",
    linkShopee: "https://s.shopee.com.br/30qIj2cr2b",
    detalhes: {
      tamanhoLabel: "Conteúdo do kit",
      tamanho: "3 passos completos: Sabonete Facial + Sérum Multicorretivo + Protetor Solar FPS 70.",
      materialLabel: "Indicação",
      material: "Tratamento uniformizador diário para todos os tipos de pele.",
      beneficio: "Rotina completa pronta para iluminar, tratar manchas e proteger contra novas marcas."
    }
  },

  // ==================== CABELOS ====================
  {
    id: "kit-maca-power-7-produtos-cronograma",
    nome: "Kit Maca Power Completo 7 Produtos — Cronograma Capilar, Shampoo 1L, Condicionador 1L e Reparador",
    categoria: "Cabelos",
    subcategoria: "Kit Profissional",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-820lk-mv4ofecbjd372a.webp"
    ],
    precoAtual: 65.00,
    desconto: 88,
    nota: 4.7,
    vendas: "+10 mil vendidos",
    linkShopee: "https://s.shopee.com.br/2Vu28AhoD3",
    detalhes: {
      tamanhoLabel: "Conteúdo do kit",
      tamanho: "7 itens: Shampoo 1L + Condicionador 1L + Máscaras Cronograma 500g + Reparador 50ml.",
      materialLabel: "Indicação",
      material: "Cabelos quimicamente tratados, ressecados, quebradiços ou sem brilho.",
      beneficio: "Tratamento de salão completo em tamanho família com custo-benefício imbatível."
    }
  },
  {
    id: "cronograma-capilar-5-em-1-fina-maria",
    nome: "Cronograma Capilar 5 em 1 Efeito Teia Passo Único H.N.R.R.P — Fina Maria",
    categoria: "Cabelos",
    subcategoria: "Máscara Capilar",
    imagens: [
      "https://down-zl-br.img.susercontent.com/sg-11134201-825ak-mr1yspqi0ow563.webp"
    ],
    precoAtual: 39.90,
    desconto: 50,
    nota: 4.9,
    vendas: "+30 mil vendidos",
    linkShopee: "https://s.shopee.com.br/6fjb5pEsuP",
    detalhes: {
      tamanhoLabel: "Praticidade",
      tamanho: "Máscara concentrada efeito teia que reúne todas as etapas em um único pote.",
      materialLabel: "Ação 5 em 1",
      material: "Hidratação, Nutrição, Reconstrução, Reposição de Massa e Proteção Térmica.",
      beneficio: "Desmaia os fios no banho em poucos minutos, eliminando porosidade e frizz."
    }
  },
  {
    id: "kit-oleo-capilar-terapia-natural-60ml",
    nome: "Kit Óleo Capilar Reparador Cronograma Terapia Capilar 100% Natural 60ml",
    categoria: "Cabelos",
    subcategoria: "Óleos & Finalizadores",
    imagens: [
      "https://down-zl-br.img.susercontent.com/sg-11134201-8261a-mju5i9fj3cavbe.webp"
    ],
    precoAtual: 15.92,
    desconto: 20,
    nota: 4.6,
    vendas: "+20 mil vendidos",
    linkShopee: "https://s.shopee.com.br/6VQAtWkBCz",
    detalhes: {
      tamanhoLabel: "Volume",
      tamanho: "Frascos de 60ml ideais para umectação, pré-shampoo e finalização diária.",
      materialLabel: "Composição",
      material: "Blend de óleos vegetais nutritivos ricos em vitaminas e antioxidantes.",
      beneficio: "Sela pontas duplas, devolve maciez imediata e protege contra o ressecamento."
    }
  },
  {
    id: "cronograma-capilar-hidra-salon-line",
    nome: "Kit Cronograma Capilar Hidra Salon Line — Máscaras Babosa, Original e Coco",
    categoria: "Cabelos",
    subcategoria: "Cronograma Capilar",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-820lb-mnygwkocjg1s12.webp"
    ],
    precoAtual: 45.15,
    desconto: 33,
    nota: 4.9,
    vendas: "+10 mil vendidos",
    linkShopee: "https://s.shopee.com.br/2LabvsDEzG",
    detalhes: {
      tamanhoLabel: "Conteúdo do kit",
      tamanho: "3 máscaras Salon Line Hidra (Babosa, Original e Leite de Coco) de 300g cada.",
      materialLabel: "Indicação",
      material: "Liberado para todos os tipos de curvatura: lisos, ondulados, cacheados e crespos.",
      beneficio: "Hidratação profunda, nutrição intensa e brilho espelhado durante todo o mês."
    }
  },

  // ==================== PERFUMARIA ====================
  {
    id: "kit-body-splash-lilli-glitter-hidratante",
    nome: "Kit Body Splash Lilli com Glitter 200ml + Hidratante Corporal Perfumado 200ml",
    categoria: "Perfumaria",
    subcategoria: "Kit Perfumado",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-820l4-mtqqf32ugr9d0e.webp"
    ],
    precoAtual: 29.98,
    desconto: 57,
    nota: 4.6,
    vendas: "+10 mil vendidos",
    linkShopee: "https://s.shopee.com.br/3B9ivRe3g2",
    detalhes: {
      tamanhoLabel: "Conteúdo do kit",
      tamanho: "1 Body Splash Iluminador 200ml + 1 Loção Hidratante 200ml mesma fragrância.",
      materialLabel: "Fragrância",
      material: "Floral sofisticado com micropartículas iluminadoras delicadas na pele.",
      beneficio: "Usar o hidratante + splash juntos multiplica a fixação e deixa a pele radiante."
    }
  },
  {
    id: "perfume-colonia-lescent-delicate-londres",
    nome: "Perfume Deo Colônia Feminino Lescent Nº2 Delicate Londres Alta Fixação",
    categoria: "Perfumaria",
    subcategoria: "Deo Colônia",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134201-820ln-mr7eqciov3lz66.webp"
    ],
    precoAtual: 29.67,
    desconto: 48,
    nota: 4.8,
    vendas: "+10 mil vendidos",
    linkShopee: "https://s.shopee.com.br/40ipv7gBge",
    detalhes: {
      tamanhoLabel: "Apresentação",
      tamanho: "Frasco elegante em vidro com borrifador spray de névoa fina.",
      materialLabel: "Família olfativa",
      material: "Floral Frutado elegante, feminino e versátil para dia e noite.",
      beneficio: "Perfume marcante e elogiado com excelente projeção e ótimo custo-benefício."
    }
  },
  {
    id: "body-splash-arabe-ayra-primacial",
    nome: "Body Splash Feminino Árabe Ayra 100ml — Primacial Perfume Floral Adocicado",
    categoria: "Perfumaria",
    subcategoria: "Perfumaria Árabe",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-820m1-mukoqlfdn280c5.webp"
    ],
    precoAtual: 25.90,
    desconto: 35,
    nota: 4.8,
    vendas: "+20 mil vendidos",
    linkShopee: "https://s.shopee.com.br/8po5frEDwf",
    detalhes: {
      tamanhoLabel: "Volume",
      tamanho: "Frasco spray de 100ml prático para levar na nécessaire ou bolsa.",
      materialLabel: "Perfil olfativo",
      material: "Inspirado na perfumaria árabe floral cremosa com notas envolventes de baunilha.",
      beneficio: "Rastro perfumado sofisticado que dura horas na pele e nas roupas."
    }
  },
  {
    id: "body-splash-my-sweet-delight-barbours",
    nome: "Body Splash My Sweet Delight Barbour's Beauty 200ml Fragrância Corporal",
    categoria: "Perfumaria",
    subcategoria: "Body Splash",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-820lr-mq228ungk5c142.webp"
    ],
    precoAtual: 60.13,
    desconto: 30,
    nota: 4.8,
    vendas: "+30 mil vendidos",
    linkShopee: "https://s.shopee.com.br/6AnKUxWh3s",
    detalhes: {
      tamanhoLabel: "Volume",
      tamanho: "Frasco generoso de 200ml da linha sucesso Barbour's Beauty.",
      materialLabel: "Família olfativa",
      material: "Adocicado fresco e moderno com fixação comparável a deo colônia.",
      beneficio: "Sensação de banho tomado e pele perfumada o dia inteiro."
    }
  },

  // ==================== CORPO & BANHO ====================
  {
    id: "kit-frutas-tropicais-lovely-face-beautiful",
    nome: "Kit Completo Frutas Tropicais Esfoliante, Sabonete e Hidratante Corporal — Face Beautiful",
    categoria: "Corpo & Banho",
    subcategoria: "Kit Banho",
    imagens: [
      "https://down-zl-br.img.susercontent.com/sg-11134201-7raua-ma31xtoo23ypde.webp"
    ],
    precoAtual: 24.90,
    desconto: 47,
    nota: 4.9,
    vendas: "+4 mil vendidos",
    linkShopee: "https://s.shopee.com.br/1BOeXqEzZv",
    detalhes: {
      tamanhoLabel: "Conteúdo do kit",
      tamanho: "Trio de autocuidado: Sabonete + Esfoliante Corporal + Hidratante Perfumado.",
      materialLabel: "Aroma",
      material: "Fragrâncias frutadas vibrantes (Morango, Melancia, Maracujá e Pêssego).",
      beneficio: "Deixa o banho relaxante e a pele renovada, lisinha e super cheirosa."
    }
  },
  {
    id: "esfoliante-corpo-rosto-clareador-laborene-500g",
    nome: "Esfoliante Corpo e Rosto Clareador Skincare 500g — Laborene",
    categoria: "Corpo & Banho",
    subcategoria: "Esfoliação",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-820m1-mo8cghvvvqpu81.webp"
    ],
    precoAtual: 19.99,
    desconto: 44,
    nota: 4.9,
    vendas: "+20 mil vendidos",
    linkShopee: "https://s.shopee.com.br/5VXdhnpcw7",
    detalhes: {
      tamanhoLabel: "Peso líquido",
      tamanho: "Pote grande de 500g que rende dezenas de aplicações no corpo e rosto.",
      materialLabel: "Textura",
      material: "Cremosa com micropartículas esfoliantes que não agridem a pele.",
      beneficio: "Remove células mortas, previne pelos encravados e auxilia a uniformizar áreas escurecidas."
    }
  },
  {
    id: "kit-puro-leite-vaquinha-4-itens",
    nome: "Kit Autocuidado Puro Leite Vaquinha: Sabonete + Esfoliante + Hidratante + Body Splash",
    categoria: "Corpo & Banho",
    subcategoria: "Spa em Casa",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-820lu-mrx8t8tfpn2e2c.webp"
    ],
    precoAtual: 41.90,
    desconto: 40,
    nota: 4.8,
    vendas: "+10 mil vendidos",
    linkShopee: "https://s.shopee.com.br/7fc8HmcuUm",
    detalhes: {
      tamanhoLabel: "Conteúdo do kit",
      tamanho: "4 produtos coordenados: Sabonete, Esfoliante, Hidratante Corporal e Body Splash.",
      materialLabel: "Fórmula",
      material: "Proteínas hidratantes do leite com toque aveludado e perfume aconchegante.",
      beneficio: "Ritual completo de banho premium perfeito para uso próprio ou para presentear."
    }
  },
  {
    id: "kit-banho-rhenuks-sabonete-hidratante-esfoliante",
    nome: "Kit Sabonete + Hidratante + Esfoliante Rhenuks 200ml Corpo e Rosto",
    categoria: "Corpo & Banho",
    subcategoria: "Hidratação & Banho",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-820lr-mqhpurv94nb423.webp"
    ],
    precoAtual: 32.98,
    desconto: 34,
    nota: 4.8,
    vendas: "+20 mil vendidos",
    linkShopee: "https://s.shopee.com.br/5AunJBvMew",
    detalhes: {
      tamanhoLabel: "Conteúdo do kit",
      tamanho: "3 frascos de 200ml cada disponíveis em 10 opções de fragrâncias.",
      materialLabel: "Uso",
      material: "Fórmula suave indicada tanto para o corpo quanto para o rosto.",
      beneficio: "Limpa, esfolia e hidrata na medida certa com ótimo rendimento diário."
    }
  },

  // ==================== ACESSÓRIOS ====================
  {
    id: "necessaire-couro-organizadora-maquiagem-viagem",
    nome: "Nécessaire Bolsa Organizadora de Maquiagem em Couro Abertura 180° Impermeável",
    categoria: "Acessórios",
    subcategoria: "Organização",
    imagens: [
      "https://down-zl-br.img.susercontent.com/sg-11134201-7rdx7-lzqwk9yllpreef.webp"
    ],
    precoAtual: 15.33,
    desconto: 62,
    nota: 4.8,
    vendas: "+40 mil vendidos",
    linkShopee: "https://s.shopee.com.br/LpXXmDpMs",
    detalhes: {
      tamanhoLabel: "Design",
      tamanho: "Abre 180° com divisórias internas e bolsos para visualizar todos os itens.",
      materialLabel: "Material",
      material: "Couro sintético PU resistente à água, fácil de limpar e com alça superior.",
      beneficio: "Cabe skincare, bases, pincéis e perfumes organizados sem vazar na mala."
    }
  },
  {
    id: "kit-13-pinceis-maquiagem-kabuki-profissional",
    nome: "Kit 13 Pincéis de Maquiagem Profissional Contorno Kabuki Cerdas Ultra Macias",
    categoria: "Acessórios",
    subcategoria: "Pincéis",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-820lk-mmvxxzgnjh1g4c.webp"
    ],
    precoAtual: 11.98,
    desconto: 59,
    nota: 4.7,
    vendas: "+100 mil vendidos",
    linkShopee: "https://s.shopee.com.br/gSNwO89tP",
    detalhes: {
      tamanhoLabel: "Conteúdo do kit",
      tamanho: "13 pincéis completos para pó, base, blush, contorno, iluminador e sombras + bolsa.",
      materialLabel: "Cerdas",
      material: "Fibras sintéticas densas e aveludadas que não soltam fios.",
      beneficio: "Acabamento uniforme e profissional pagando menos de R$ 1 por pincel."
    }
  },
  {
    id: "kit-3-necessaires-washbag-impermeavel",
    nome: "Kit 3 Bolsas Nécessaires Washbag Transparente Impermeável P, M e G",
    categoria: "Acessórios",
    subcategoria: "Viagem & Bolsa",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-820lw-mruiirfj7dol14.webp"
    ],
    precoAtual: 23.98,
    desconto: 52,
    nota: 4.9,
    vendas: "+10 mil vendidos",
    linkShopee: "https://s.shopee.com.br/1W1UvvHlzQ",
    detalhes: {
      tamanhoLabel: "Conteúdo do kit",
      tamanho: "3 tamanhos (Pequena, Média e Grande) com alça reforçada e zíper.",
      materialLabel: "Material",
      material: "PVC fosco impermeável que protege contra respingos no banheiro, praia ou academia.",
      beneficio: "Separa maquiagem, skincare e itens de cabelo com praticidade total."
    }
  },
  {
    id: "kit-esponjas-maquiagem-sem-latex",
    nome: "Kit Esponjas de Maquiagem Multicoloridas Sem Látex para Base e Corretivo",
    categoria: "Acessórios",
    subcategoria: "Esponjas",
    imagens: [
      "https://down-zl-br.img.susercontent.com/sg-11134301-8260r-mloasaqsqvwv77.webp"
    ],
    precoAtual: 15.23,
    desconto: 28,
    nota: 4.9,
    vendas: "+9 mil vendidos",
    linkShopee: "https://s.shopee.com.br/5AunInaBzl",
    detalhes: {
      tamanhoLabel: "Uso seco ou úmido",
      tamanho: "Crescem quando umedecidas, alcançando cantinhos dos olhos e abas do nariz.",
      materialLabel: "Material",
      material: "Espuma hidrofílica livre de látex, super macia e lavável.",
      beneficio: "Aplica base, corretivo e pó solto com efeito natural segunda pele sem marcas."
    }
  },

  // ==================== LOTE 2 — NOVOS ACHADINHOS (20 ITENS) ====================
  {
    id: "po-translucido-solto-boca-rosa-payot",
    nome: "Pó Translúcido Facial Solto Boca Rosa Beauty by Payot Acabamento Aveludado",
    categoria: "Maquiagem",
    subcategoria: "Pele & Selagem",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-81z1k-mea4bw2fdeyq6f.webp"
    ],
    precoAtual: 17.99,
    desconto: 78,
    nota: 4.9,
    vendas: "+20 mil vendidos",
    linkShopee: "https://s.shopee.com.br/7VIi8TzH1k",
    detalhes: {
      tamanhoLabel: "Acabamento",
      tamanho: "Pó solto ultrafino que sela a maquiagem sem estourar no flash.",
      materialLabel: "Indicação",
      material: "Disfarça poros e linhas finas, controlando o brilho ao longo do dia.",
      beneficio: "Deixa a pele com toque de seda e aumenta muito a durabilidade da base e corretivo."
    }
  },
  {
    id: "base-liquida-melu-ruby-rose-rr872",
    nome: "Base Líquida Facial Melu by Ruby Rose Cobertura Média Matte Confortável",
    categoria: "Maquiagem",
    subcategoria: "Pele",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-7r98o-lmhimjpug2ra31.webp"
    ],
    precoAtual: 10.00,
    desconto: 66,
    nota: 4.8,
    vendas: "+10 mil vendidos",
    linkShopee: "https://s.shopee.com.br/6fjb8tuvYz",
    detalhes: {
      tamanhoLabel: "Modelo",
      tamanho: "Bisnaga prática RR872 com ampla cartela de tons para todos os subtons de pele.",
      materialLabel: "Fórmula",
      material: "Enriquecida com Extrato de Chá Verde, Manteiga de Cacau e Aloe Vera.",
      beneficio: "Uniformiza a pele com efeito matte natural sem craquelar nem ressecar."
    }
  },
  {
    id: "corretivo-liquido-flawless-ruby-rose",
    nome: "Corretivo Líquido Facial Flawless Collection Alta Cobertura — Ruby Rose",
    categoria: "Maquiagem",
    subcategoria: "Correção & Iluminação",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-7r98o-m3c04ijcscadac.webp"
    ],
    precoAtual: 10.99,
    desconto: 63,
    nota: 4.9,
    vendas: "+3 mil vendidos",
    linkShopee: "https://s.shopee.com.br/20xlaKH5m2",
    detalhes: {
      tamanhoLabel: "Aplicador",
      tamanho: "Pincel doe-foot preciso ideal para olheiras, manchinhas e contorno.",
      materialLabel: "Textura",
      material: "Fluida de secagem equilibrada que permite construir camadas sem marcar linhas.",
      beneficio: "Cobre olheiras profundas e ilumina o centro do rosto com acabamento impecável."
    }
  },
  {
    id: "blush-compacto-natural-flush-silk-skin-ruby-rose",
    nome: "Blush Compacto Natural Flush Linha Silk Skin Alta Pigmentação — Ruby Rose",
    categoria: "Maquiagem",
    subcategoria: "Blush",
    imagens: [
      "https://down-zl-br.img.susercontent.com/sg-11134201-8262i-mjizvrage8038f.webp"
    ],
    precoAtual: 17.59,
    desconto: 41,
    nota: 5.0,
    vendas: "+5 mil vendidos",
    linkShopee: "https://s.shopee.com.br/5AunMFtPTP",
    detalhes: {
      tamanhoLabel: "Linha",
      tamanho: "Estojo compacto Silk Skin com cores coringas que valorizam qualquer maquiagem.",
      materialLabel: "Textura",
      material: "Pó micronizado aveludado que esfuma facilmente sem manchar a base.",
      beneficio: "Efeito corado saudável imediato com longa fixação na pele."
    }
  },
  {
    id: "dr-althea-345-relief-cream-kbeauty",
    nome: "Dr. Althea 345 Relief Cream / 147 Barrier Cream Hidratante Reparador Coreano 50ml",
    categoria: "Skincare",
    subcategoria: "K-Beauty Reparador",
    imagens: [
      "https://down-zl-br.img.susercontent.com/sg-11134207-825aq-mv5lwbhuyj9ld9.webp"
    ],
    precoAtual: 58.99,
    desconto: 79,
    nota: 5.0,
    vendas: "+3 mil vendidos",
    linkShopee: "https://s.shopee.com.br/7KzHwPXql1",
    detalhes: {
      tamanhoLabel: "Volume",
      tamanho: "Bisnaga de 50ml — um dos hidratantes coreanos mais virais do mundo.",
      materialLabel: "Fórmula K-Beauty",
      material: "Niacinamida, Pantenol, Resveratrol e Ceramidas calmantes de rápida absorção.",
      beneficio: "Acalma vermelhidão, recupera a barreira cutânea e cuida de marcas pós-acne."
    }
  },
  {
    id: "agua-micelar-loreal-paris-5-em-1-400ml",
    nome: "Água Micelar Purificante 5 em 1 L'Oréal Paris Dermo Expertise 400ml",
    categoria: "Skincare",
    subcategoria: "Demaquilante & Limpeza",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-820le-mpjh74cnm9dt6f.webp"
    ],
    precoAtual: 35.90,
    desconto: 51,
    nota: 5.0,
    vendas: "+1 mil vendidos",
    linkShopee: "https://s.shopee.com.br/9V3mWHjcFq",
    detalhes: {
      tamanhoLabel: "Volume",
      tamanho: "Frasco grande econômico de 400ml que rende até 200 aplicações.",
      materialLabel: "Ação 5 em 1",
      material: "Limpa, demaquila, purifica, suaviza e reequilibra — oil-free e sem enxágue.",
      beneficio: "Remove maquiagem do rosto, olhos e lábios sem agredir nem deixar resíduo oleoso."
    }
  },
  {
    id: "serum-principia-niacinamida-10-zinco-nc10",
    nome: "Sérum Facial Principia NC-10 com 10% Niacinamida + 1% Zinco PCA Antioleosidade",
    categoria: "Skincare",
    subcategoria: "Sérum Antioleosidade",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-81z1k-miajsqf4sgsm59.webp"
    ],
    precoAtual: 59.15,
    desconto: 9,
    nota: 4.9,
    vendas: "+80 mil vendidos",
    linkShopee: "https://s.shopee.com.br/6L6kkWcruJ",
    detalhes: {
      tamanhoLabel: "Apresentação",
      tamanho: "Frasco conta-gotas de 30ml para uso diário de manhã e à noite.",
      materialLabel: "Ativos concentrados",
      material: "10% de Niacinamida pura + 1% de Zinco PCA controlador de sebo.",
      beneficio: "Reduz cravos, espinhas, poros dilatados e uniformiza manchas escuras de acne."
    }
  },
  {
    id: "calming-cream-hidratante-facial-creamy-40g",
    nome: "Gel Creme Hidratante Calmante Facial Calming Cream — Creamy Skincare 40g",
    categoria: "Skincare",
    subcategoria: "Hidratação Facial",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-81z1k-mfbh51pwluyudd.webp"
    ],
    precoAtual: 49.99,
    desconto: 18,
    nota: 5.0,
    vendas: "+40 mil vendidos",
    linkShopee: "https://s.shopee.com.br/9fNCihGASL",
    detalhes: {
      tamanhoLabel: "Peso líquido",
      tamanho: "Bisnaga airless de 40g com textura gel-creme ultraleve.",
      materialLabel: "Indicação",
      material: "Perfeito para peles sensíveis, oleosas ou em uso de ácidos e retinoides.",
      beneficio: "Alívio imediato da sensibilidade, hidratação leve sem pesar e reforço da barreira da pele."
    }
  },
  {
    id: "kit-celebridades-lola-cosmetics-3-mascaras",
    nome: "Kit Celebridades Lola Cosmetics Original — Danos Vorazes + Rapunzel + Morte Súbita",
    categoria: "Cabelos",
    subcategoria: "Cronograma Lola",
    imagens: [
      "https://down-zl-br.img.susercontent.com/sg-11134201-8257y-mvw0ds14rvgq08.webp"
    ],
    precoAtual: 44.90,
    desconto: 44,
    nota: 4.9,
    vendas: "+10 mil vendidos",
    linkShopee: "https://s.shopee.com.br/5fr3xNZ3Yb",
    detalhes: {
      tamanhoLabel: "Conteúdo do kit",
      tamanho: "3 máscaras icônicas Lola de 100g cada: Morte Súbita, Rapunzel e Danos Vorazes.",
      materialLabel: "Fórmula vegana",
      material: "100% vegano, cruelty-free e liberado para técnicas Low/No Poo.",
      beneficio: "Cronograma completo das 3 linhas mais amadas da Lola com perfume incrível."
    }
  },
  {
    id: "oleo-extraordinario-elseve-loreal-100ml",
    nome: "Óleo Capilar Finalizador Elseve Óleo Extraordinário Antifrizz Térmico L'Oréal 100ml",
    categoria: "Cabelos",
    subcategoria: "Óleo Finalizador",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-820m1-mvnjz2y8ei9s55.webp"
    ],
    precoAtual: 36.90,
    desconto: 39,
    nota: 4.9,
    vendas: "+70 mil vendidos",
    linkShopee: "https://s.shopee.com.br/AUwJiQYcAi",
    detalhes: {
      tamanhoLabel: "Volume",
      tamanho: "Frasco pump de 100ml que dura meses mesmo usando todos os dias.",
      materialLabel: "Proteção térmica",
      material: "Combinação de 6 óleos de flores preciosas com proteção térmica até 230°C.",
      beneficio: "Nutre, controla o frizz instantaneamente e dá brilho espelhado sem pesar nos fios."
    }
  },
  {
    id: "mascara-efeito-teia-elseve-collagen-lifter-300g",
    nome: "Máscara Tratamento Efeito Teia Resgate de Massa Elseve Collagen Lifter L'Oréal 300g",
    categoria: "Cabelos",
    subcategoria: "Reconstrução & Massa",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-820lh-mpmhn5d8dh4z68.webp"
    ],
    precoAtual: 31.90,
    desconto: 26,
    nota: 4.9,
    vendas: "+30 mil vendidos",
    linkShopee: "https://s.shopee.com.br/5qAU9r7qFQ",
    detalhes: {
      tamanhoLabel: "Peso líquido",
      tamanho: "Pote de 300g com textura efeito teia de alta aderência aos fios.",
      materialLabel: "Ativo principal",
      material: "Peptídeos de Colágeno Vegetal que encorpam cabelos finos e fragilizados.",
      beneficio: "Devolve massa capilar, volume saudável, maciez e movimento desde o primeiro uso."
    }
  },
  {
    id: "oleo-reparador-lola-danos-vorazes-50ml",
    nome: "Óleo Capilar Reparador Lola Cosmetics Danos Vorazes Antifrizz Brilho Intenso 50ml",
    categoria: "Cabelos",
    subcategoria: "Reparação de Pontas",
    imagens: [
      "https://down-zl-br.img.susercontent.com/sg-11134201-7rcfc-ls1gld6cdfeoe3.webp"
    ],
    precoAtual: 22.41,
    desconto: 10,
    nota: 4.9,
    vendas: "+10 mil vendidos",
    linkShopee: "https://s.shopee.com.br/2LabzFuTaB",
    detalhes: {
      tamanhoLabel: "Volume",
      tamanho: "Frasco de 50ml compacto e concentrado.",
      materialLabel: "Ativos",
      material: "Complexo Probiótico + Cannabinoid Active System (CBA) vegano.",
      beneficio: "Repara a cutícula de fios danificados por química ou calor e alinha as pontas."
    }
  },
  {
    id: "kit-body-splash-arabe-60ml-shakan-coroa",
    nome: "Body Splash Feminino Perfumaria Árabe Luxo 60ml — Coleção Coroa Oriental",
    categoria: "Perfumaria",
    subcategoria: "Perfumaria Árabe",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-820m3-mpnvskafmdc004.webp"
    ],
    precoAtual: 17.90,
    desconto: 75,
    nota: 4.6,
    vendas: "+8 mil vendidos",
    linkShopee: "https://s.shopee.com.br/4fyWlkFsJd",
    detalhes: {
      tamanhoLabel: "Apresentação",
      tamanho: "Frasco de 60ml com tampa coroa colecionável ideal para levar na bolsa.",
      materialLabel: "Fragrâncias",
      material: "Versões inspiradas nos maiores sucessos árabes (Amber, Sereia, Rubi e Ametysta).",
      beneficio: "Perfume envolvente e sofisticado para reaplicar sempre que quiser ao longo do dia."
    }
  },
  {
    id: "body-splash-arabe-amber-royale-primacial",
    nome: "Body Splash Feminino Árabe Amber Royale 100ml — Primacial Perfume Oriental",
    categoria: "Perfumaria",
    subcategoria: "Oriental Âmbar",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-820lk-mukoqlfbx98j53.webp"
    ],
    precoAtual: 24.90,
    desconto: 38,
    nota: 4.8,
    vendas: "+8 mil vendidos",
    linkShopee: "https://s.shopee.com.br/115EP0hAfF",
    detalhes: {
      tamanhoLabel: "Volume",
      tamanho: "Frasco spray de 100ml da linha árabe Primacial.",
      materialLabel: "Família olfativa",
      material: "Oriental Ambarado quente, elegante e marcante.",
      beneficio: "Excelente fixação na pele com aroma luxuoso ideal para tardes e noites especiais."
    }
  },
  {
    id: "body-splash-ciclo-kiss-feminino-200ml",
    nome: "Body Splash Feminino Ciclo Cosméticos Kiss 200ml Fragrância Marcante e Sedutora",
    categoria: "Perfumaria",
    subcategoria: "Body Splash",
    imagens: [
      "https://down-zl-br.img.susercontent.com/sg-11134201-8259e-mq202z5e3a4t31.webp"
    ],
    precoAtual: 30.93,
    desconto: 38,
    nota: 4.9,
    vendas: "+5 mil vendidos",
    linkShopee: "https://s.shopee.com.br/6VQAx9U9g0",
    detalhes: {
      tamanhoLabel: "Volume",
      tamanho: "Frasco de 200ml da consagrada linha Kiss da Ciclo Cosméticos.",
      materialLabel: "Família olfativa",
      material: "Floral Oriental com notas de amêndoa, cassia, jasmim, tuberosa e cacau.",
      beneficio: "Um dos body splashes nacionais mais elogiados pela projeção digna de perfume."
    }
  },
  {
    id: "esfoliante-antifoliculite-qbumbum-poran-200g",
    nome: "Esfoliante Corporal Combate Foliculite Pele Lisinha e Macia Q BumBum Porán 200g",
    categoria: "Corpo & Banho",
    subcategoria: "Tratamento Corporal",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-820m8-mlgfm9a96v470c.webp"
    ],
    precoAtual: 18.99,
    desconto: 62,
    nota: 4.9,
    vendas: "+500 vendidos",
    linkShopee: "https://s.shopee.com.br/AAJTJxeykg",
    detalhes: {
      tamanhoLabel: "Peso líquido",
      tamanho: "Pote de 200g focado em glúteos, coxas e áreas propensas à foliculite.",
      materialLabel: "Ação renovadora",
      material: "Esfoliação eficaz combinada com ativos calmantes e hidratantes.",
      beneficio: "Ajuda a desobstruir poros, prevenir bolinhas e deixar a pele super macia."
    }
  },
  {
    id: "nivea-locao-hidratante-corporal-milk-400ml",
    nome: "Loção Deo-Hidratante Corporal NIVEA Milk Hidratação Profunda 48h 400ml",
    categoria: "Corpo & Banho",
    subcategoria: "Hidratação Intensa",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-820lc-mvd9qf2oa3gi73.webp"
    ],
    precoAtual: 21.81,
    desconto: 32,
    nota: 4.9,
    vendas: "+60 mil vendidos",
    linkShopee: "https://s.shopee.com.br/BW7PYD2qW",
    detalhes: {
      tamanhoLabel: "Volume",
      tamanho: "Embalagem grande de 400ml para uso diário em todo o corpo.",
      materialLabel: "Fórmula clássica",
      material: "Sérum de Hidratação Profunda com 2x mais Óleo de Amêndoas puro.",
      beneficio: "Elimina o aspecto esbranquiçado de pele seca e nutre intensamente por 48 horas."
    }
  },
  {
    id: "nivea-sabonete-liquido-oleo-de-banho-200ml",
    nome: "Sabonete Líquido Corporal NIVEA Óleo de Banho com 55% de Óleos Naturais 200ml",
    categoria: "Corpo & Banho",
    subcategoria: "Óleo de Banho",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-820l4-mvvvvipc27sz33.webp"
    ],
    precoAtual: 34.90,
    desconto: 22,
    nota: 4.9,
    vendas: "+50 mil vendidos",
    linkShopee: "https://s.shopee.com.br/AUwJibq24I",
    detalhes: {
      tamanhoLabel: "Volume",
      tamanho: "Frasco de 200ml que se transforma em espuma cremosa em contato com a água.",
      materialLabel: "Composição",
      material: "55% de óleos naturais nutritivos — substitui o sabonete comum hidratando no chuveiro.",
      beneficio: "Deixa a pele acetinada, macia e protegida contra o ressecamento da água quente."
    }
  },
  {
    id: "kit-escova-raquete-escova-magica-touca-cetim",
    nome: "Kit Capilar Antifrizz: Escova Raquete Curvada + Escova Mágica + Touca de Cetim",
    categoria: "Acessórios",
    subcategoria: "Cuidado Capilar",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-820lv-mqxjra1gjkskae.webp"
    ],
    precoAtual: 12.99,
    desconto: 57,
    nota: 4.9,
    vendas: "+10 mil vendidos",
    linkShopee: "https://s.shopee.com.br/5AunMqZzni",
    detalhes: {
      tamanhoLabel: "Conteúdo do kit",
      tamanho: "3 peças essenciais: 1 Escova Raquete Ventilada + 1 Escova Desembaraçadora + 1 Touca de Cetim.",
      materialLabel: "Benefício antifrizz",
      material: "Cerdas flexíveis que não quebram os fios + cetim macio que preserva a hidratação à noite.",
      beneficio: "Desembaraça sem dor no banho e mantém escova ou cachos alinhados ao acordar."
    }
  },
  {
    id: "kit-cutelaria-profissional-alicate-espatula-inox",
    nome: "Kit 3 Peças Cutelaria Manicure Profissional Alicate Afiado + Espátula + Palito Inox",
    categoria: "Acessórios",
    subcategoria: "Unhas & Manicure",
    imagens: [
      "https://down-zl-br.img.susercontent.com/sg-11134201-8257t-mwknnpn11wjs15.webp"
    ],
    precoAtual: 21.90,
    desconto: 27,
    nota: 4.8,
    vendas: "+30 mil vendidos",
    linkShopee: "https://s.shopee.com.br/BW7PgwYNK",
    detalhes: {
      tamanhoLabel: "Conteúdo do kit",
      tamanho: "1 Alicate de Cutícula + 1 Espátula Dupla Empurradora + 1 Palito Limpador.",
      materialLabel: "Material",
      material: "100% Aço Inoxidável cirúrgico esterilizável em estufa ou autoclave.",
      beneficio: "Corte preciso, cabo antideslizante ergonômico e durabilidade profissional."
    }
  },

  // ==================== LOTE 3 — EXPANSÃO DE CATÁLOGO ====================
  {
    id: "bruma-facial-fixadora-matte-lady-beauty-130ml",
    nome: "Bruma Facial Fixadora de Maquiagem Matte Hidratante 130ml — Lady Beauty",
    categoria: "Maquiagem",
    subcategoria: "Fixação & Preparação",
    imagens: [
      "https://down-zl-br.img.susercontent.com/sg-11134201-7rdwz-lxcve64ks37s75.webp"
    ],
    precoAtual: 13.90,
    desconto: 33,
    nota: 4.8,
    vendas: "+6 mil vendidos",
    linkShopee: "https://s.shopee.com.br/40iq1VVkIo",
    detalhes: {
      tamanhoLabel: "Volume",
      tamanho: "Frasco spray de névoa suave com 130ml para usar antes e depois da make.",
      materialLabel: "Acabamento",
      material: "Efeito matte confortável que tira o aspecto pesado de pó da pele.",
      beneficio: "Prolonga a fixação da maquiagem por horas mantendo a pele fresca e hidratada."
    }
  },
  {
    id: "paleta-multifuncional-ruby-rose-honor-glass-glam",
    nome: "Paleta Multifuncional Ruby Rose Honor Glass Glam Selection Blush, Iluminador e Sombra",
    categoria: "Maquiagem",
    subcategoria: "Rosto & Olhos",
    imagens: [
      "https://down-zl-br.img.susercontent.com/sg-11134201-82595-mqhs8edl28e9f1.webp"
    ],
    precoAtual: 20.69,
    desconto: 15,
    nota: 4.9,
    vendas: "+3 mil vendidos",
    linkShopee: "https://s.shopee.com.br/7AfrnNrkGY",
    detalhes: {
      tamanhoLabel: "Versatilidade 3 em 1",
      tamanho: "Estojo completo reunindo tons de blush, iluminador espelhado e sombras.",
      materialLabel: "Textura",
      material: "Partículas ultrafinas de brilho sofisticado e fácil esfumado.",
      beneficio: "Praticidade total para criar uma make iluminada inteira com uma única paleta."
    }
  },
  {
    id: "batom-liquido-lip-matte-latika",
    nome: "Batom Líquido Lip Matte Longa Duração Alta Cobertura — Latika",
    categoria: "Maquiagem",
    subcategoria: "Lábios",
    imagens: [
      "https://down-zl-br.img.susercontent.com/5708b0115178fc95a7d8c3567702c6aa.webp"
    ],
    precoAtual: 22.90,
    desconto: 23,
    nota: 4.9,
    vendas: "+8 mil vendidos",
    linkShopee: "https://s.shopee.com.br/8VBFNtKWBo",
    detalhes: {
      tamanhoLabel: "Acabamento",
      tamanho: "Batom líquido matte clássico da Latika com aplicador de precisão.",
      materialLabel: "Conforto labial",
      material: "Seca sem craquelar, não transfere facilmente e mantém os lábios macios.",
      beneficio: "Cor intensa e uniforme em uma única camada para durar o dia todo."
    }
  },
  {
    id: "gel-sobrancelhas-super-fluff-btwo-b",
    nome: "Gel Modelador de Sobrancelhas B.TWO.B Super Fluff com Pente Aplicador Alta Fixação",
    categoria: "Maquiagem",
    subcategoria: "Sobrancelhas",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-820l9-mw9rrzdtkd1ed5.webp"
    ],
    precoAtual: 40.59,
    desconto: 42,
    nota: 4.8,
    vendas: "+9 mil vendidos",
    linkShopee: "https://s.shopee.com.br/5VXdoRqJzJ",
    detalhes: {
      tamanhoLabel: "Acessório incluso",
      tamanho: "Acompanha aplicador pente duplo para alinhar e laminar os fios.",
      materialLabel: "Fórmula incolor",
      material: "Gel transparente de alta fixação que não deixa resíduos brancos.",
      beneficio: "Efeito brow lamination natural mantendo as sobrancelhas penteadas o dia inteiro."
    }
  },
  {
    id: "adesivo-secativo-espinhas-hidrocoloide-invisivel",
    nome: "Kit Adesivos Secativos de Espinha Hidrocoloide Invisível Dia e Noite Antiacne",
    categoria: "Skincare",
    subcategoria: "Antiacne Pontual",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-820m8-mqi5cfbuigw3a1.webp"
    ],
    precoAtual: 6.99,
    desconto: 50,
    nota: 4.7,
    vendas: "+9 mil vendidos",
    linkShopee: "https://s.shopee.com.br/4fyWp2m04M",
    detalhes: {
      tamanhoLabel: "Apresentação",
      tamanho: "Cartelas com adesivos redondos ultrafinos em diferentes diâmetros.",
      materialLabel: "Tecnologia",
      material: "Curativo hidrocoloide translúcido que absorve a secreção e aceita maquiagem por cima.",
      beneficio: "Acelera a cicatrização da espinha da noite para o dia e evita cutucar ou manchar."
    }
  },
  {
    id: "hidratante-facial-neutrogena-hydro-boost-50g",
    nome: "Hidratante Facial Neutrogena Hydro Boost Water Gel com Ácido Hialurônico 50g",
    categoria: "Skincare",
    subcategoria: "Hidratação Oil-Free",
    imagens: [
      "https://down-zl-br.img.susercontent.com/sg-11134201-7repa-m2vd73pmy0rre3.webp"
    ],
    precoAtual: 54.99,
    desconto: 38,
    nota: 4.9,
    vendas: "+10 mil vendidos",
    linkShopee: "https://s.shopee.com.br/70MRbDokDq",
    detalhes: {
      tamanhoLabel: "Peso líquido",
      tamanho: "Pote de 50g com textura gel refrescante de absorção imediata.",
      materialLabel: "Fórmula dermatológica",
      material: "Ácido Hialurônico 100% oil-free e não comedogênico.",
      beneficio: "Renova os níveis de água da pele por 48h sem obstruir os poros nem dar brilho excessivo."
    }
  },
  {
    id: "serum-principia-vitamina-c-vc10-30ml",
    nome: "Sérum Facial Antioxidante Principia VC-10 com 10% Vitamina C + Ácido Ferúlico 30ml",
    categoria: "Skincare",
    subcategoria: "Antioxidante & Viço",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-81z1k-mibovvs629s2e2.webp"
    ],
    precoAtual: 69.16,
    desconto: 9,
    nota: 4.9,
    vendas: "+70 mil vendidos",
    linkShopee: "https://s.shopee.com.br/2gDSRHztbH",
    detalhes: {
      tamanhoLabel: "Volume",
      tamanho: "Frasco âmbar conta-gotas de 30ml ideal para usar antes do protetor solar.",
      materialLabel: "Ativos",
      material: "10% de Vitamina C estabilizada + 0,5% de Ácido Ferúlico potencializador.",
      beneficio: "Ilumina a pele, combate radicais livres, suaviza manchas e estimula firmeza."
    }
  },
  {
    id: "cerave-locao-facial-hidratante-52ml",
    nome: "Loção Facial Hidratante CeraVe com 3 Ceramidas Essenciais e Niacinamida 52ml",
    categoria: "Skincare",
    subcategoria: "Barreira Cutânea",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-820ma-mti5ca6mgg742f.webp"
    ],
    precoAtual: 81.99,
    desconto: 33,
    nota: 5.0,
    vendas: "+2 mil vendidos",
    linkShopee: "https://s.shopee.com.br/BW7SjhwNF",
    detalhes: {
      tamanhoLabel: "Volume",
      tamanho: "Bisnaga com válvula pump de 52ml desenvolvida com dermatologistas.",
      materialLabel: "Tecnologia MVE",
      material: "3 Ceramidas essenciais, Ácido Hialurônico e Niacinamida sem perfume.",
      beneficio: "Liberação prolongada de hidratação por 24h restaurando a barreira protetora do rosto."
    }
  },
  {
    id: "truss-uso-obrigatorio-original-260ml",
    nome: "Truss Uso Obrigatório Reconstrutor Capilar e Leave-in Profissional 260ml",
    categoria: "Cabelos",
    subcategoria: "Reconstrução Premium",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-820lc-mqz5tccusqo74e.webp"
    ],
    precoAtual: 45.00,
    desconto: 65,
    nota: 4.8,
    vendas: "+1 mil vendidos",
    linkShopee: "https://s.shopee.com.br/6AnKbyxhuL",
    detalhes: {
      tamanhoLabel: "Volume",
      tamanho: "Frasco spray de 260ml — pode ser usado como tratamento no banho ou leave-in.",
      materialLabel: "Ação reconstrutora",
      material: "Aminoácidos reconstrutores e protetor térmico contra secador e chapinha.",
      beneficio: "Recupera cabelos descoloridos ou fragilizados devolvendo força, sedosidade e brilho."
    }
  },
  {
    id: "kit-eudora-siage-shampoo-condicionador",
    nome: "Kit Capilar Eudora Siàge Shampoo + Condicionador Tratamento de Salão",
    categoria: "Cabelos",
    subcategoria: "Dupla Diária",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-7qukw-lf65j4fllbzf52.webp"
    ],
    precoAtual: 79.90,
    desconto: 47,
    nota: 5.0,
    vendas: "+7 mil vendidos",
    linkShopee: "https://s.shopee.com.br/2BHBqUl1ba",
    detalhes: {
      tamanhoLabel: "Conteúdo do kit",
      tamanho: "1 Shampoo + 1 Condicionador da linha profissional Eudora Siàge.",
      materialLabel: "Biotecnologia Affinité 4D",
      material: "Detecta os danos do fio e trata até a camada mais profunda mesmo após o enxágue.",
      beneficio: "Limpeza hidratante, fios alinhados, perfumados e com maciez imediata."
    }
  },
  {
    id: "mascara-hidratacao-morte-subita-lola-450g",
    nome: "Máscara Super Hidratante Morte Súbita 450g — Lola Cosmetics",
    categoria: "Cabelos",
    subcategoria: "Hidratação Profunda",
    imagens: [
      "https://down-zl-br.img.susercontent.com/sg-11134201-82587-msn8e6rkwpaa47.webp"
    ],
    precoAtual: 39.90,
    desconto: 47,
    nota: 4.9,
    vendas: "+1 mil vendidos",
    linkShopee: "https://s.shopee.com.br/907Vz5c95n",
    detalhes: {
      tamanhoLabel: "Peso líquido",
      tamanho: "Pote grande de 450g da máscara mais famosa da Lola Cosmetics.",
      materialLabel: "Fórmula vegana",
      material: "Extrato de Aloe Vera, Óleo de Coco, Manteiga de Cacau e Aminoácidos.",
      beneficio: "Salva fios sedentos e pós-coloração na primeira aplicação, desembaraçando como manteiga."
    }
  },
  {
    id: "kit-2-tonicos-capilares-alho-gota-dourada",
    nome: "Kit 2 Tônicos Capilares para Fortalecimento Antiqueda Gota Dourada 100ml",
    categoria: "Cabelos",
    subcategoria: "Crescimento & Raiz",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-7r98o-mc23b0nwwvyd6f.webp"
    ],
    precoAtual: 25.00,
    desconto: 28,
    nota: 4.9,
    vendas: "+8 mil vendidos",
    linkShopee: "https://s.shopee.com.br/1qeLRxxt0E",
    detalhes: {
      tamanhoLabel: "Conteúdo do kit",
      tamanho: "2 frascos de 100ml com medidor graduado de aplicações na raiz.",
      materialLabel: "Ação fortalecedora",
      material: "Extrato de Alho desodorizado, Aloe Vera e Calêndula para o couro cabeludo.",
      beneficio: "Fortalece a raiz, combate queda e caspa e auxilia no crescimento saudável dos fios."
    }
  },
  {
    id: "perfume-arabe-sabah-al-ward-100ml-edp",
    nome: "Perfume Feminino Árabe Sabah Al Ward Eau de Parfum 100ml Alta Fixação",
    categoria: "Perfumaria",
    subcategoria: "Eau de Parfum Árabe",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-7r98o-ma5yywimmow1b5.webp"
    ],
    precoAtual: 149.00,
    desconto: 38,
    nota: 4.8,
    vendas: "+10 mil vendidos",
    linkShopee: "https://s.shopee.com.br/7fc8OwmOxu",
    detalhes: {
      tamanhoLabel: "Volume",
      tamanho: "Frasco luxuoso de 100ml Eau de Parfum (EDP) em caixa colecionável.",
      materialLabel: "Família olfativa",
      material: "Oriental Floral envolvente com pimenta rosa, mandarina, flor de laranjeira, cacau e baunilha.",
      beneficio: "Um dos perfumes árabes mais desejados do Brasil, com fixação e rastro impressionantes."
    }
  },
  {
    id: "lattafa-yara-perfume-mist-body-splash-250ml",
    nome: "Lattafa Yara Perfume Mist Body Splash Feminino Árabe Original 250ml",
    categoria: "Perfumaria",
    subcategoria: "Perfumaria Árabe",
    imagens: [
      "https://down-zl-br.img.susercontent.com/sg-11134201-824hb-mpwodn8jefbfc0.webp"
    ],
    precoAtual: 119.90,
    desconto: 28,
    nota: 5.0,
    vendas: "+140 vendidos",
    linkShopee: "https://s.shopee.com.br/BW7T0SClo",
    detalhes: {
      tamanhoLabel: "Volume",
      tamanho: "Frasco spray grande de 250ml do fenômeno mundial Yara da Lattafa.",
      materialLabel: "Perfil olfativo",
      material: "Gourmand Floral cremoso com notas de orquídea, frutas tropicais, baunilha e almíscar.",
      beneficio: "Aroma doce aveludado inconfundível perfeito para perfumar o corpo e cabelos."
    }
  },
  {
    id: "body-splash-cheiro-de-perigo-spoiler-200ml",
    nome: "Body Splash Feminino Cheiro de Perigo Spoiler 200ml Fragrância Marcante",
    categoria: "Perfumaria",
    subcategoria: "Body Splash",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-820lz-mts5mch6xtz64f.webp"
    ],
    precoAtual: 69.89,
    desconto: 30,
    nota: 4.9,
    vendas: "+8 mil vendidos",
    linkShopee: "https://s.shopee.com.br/9AQwBiBu0T",
    detalhes: {
      tamanhoLabel: "Volume",
      tamanho: "Frasco spray de 200ml versátil para dia e noite.",
      materialLabel: "Perfil olfativo",
      material: "Fragrância feminina sensual, moderna e elogiada por onde passa.",
      beneficio: "Alta concentração aromática que entrega presença de perfume com leveza de splash."
    }
  },
  {
    id: "body-splash-giovanna-baby-classic-260ml",
    nome: "Body Splash Desodorante Colônia Giovanna Baby Fragrância Clássica 260ml",
    categoria: "Perfumaria",
    subcategoria: "Clássico Pós-Banho",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-820m3-mu2d4iwuhkhv09.webp"
    ],
    precoAtual: 25.99,
    desconto: 13,
    nota: 4.9,
    vendas: "+1 mil vendidos",
    linkShopee: "https://s.shopee.com.br/4qHx1dDDSR",
    detalhes: {
      tamanhoLabel: "Volume",
      tamanho: "Embalagem generosa de 260ml com válvula spray.",
      materialLabel: "Família olfativa",
      material: "Bouquet floral lavanda delicado e confortável que nunca sai de moda.",
      beneficio: "Cheirinho inconfundível de aconchego e banho fresco a qualquer hora do dia."
    }
  },
  {
    id: "body-splash-ciclo-forever-feminino-200ml",
    nome: "Body Splash Feminino Ciclo Cosméticos Forever 200ml Doce Envolvente",
    categoria: "Perfumaria",
    subcategoria: "Body Splash",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-7qukw-lhtpb811dbp39d.webp"
    ],
    precoAtual: 39.90,
    desconto: 11,
    nota: 4.9,
    vendas: "+1 mil vendidos",
    linkShopee: "https://s.shopee.com.br/1ChGwE3Ak",
    detalhes: {
      tamanhoLabel: "Volume",
      tamanho: "Frasco estampado de 200ml da linha best-seller Forever.",
      materialLabel: "Notas olfativas",
      material: "Frutado Gourmand com lichia, kiwi, chocolate branco, jasmim e musk.",
      beneficio: "Perfuma com doçura equilibrada e excelente duração na pele."
    }
  },
  {
    id: "desodorante-creme-herbissimo-care-rosa-mosqueta",
    nome: "Creme Desodorante Antitranspirante Herbíssimo Care Rosa Mosqueta & Niacinamida 55g",
    categoria: "Corpo & Banho",
    subcategoria: "Cuidado das Axilas",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-820ma-mu0np745ex373e.webp"
    ],
    precoAtual: 11.12,
    desconto: 20,
    nota: 4.9,
    vendas: "+100 mil vendidos",
    linkShopee: "https://s.shopee.com.br/8KrpCSd4dv",
    detalhes: {
      tamanhoLabel: "Peso líquido",
      tamanho: "Bisnaga prática aplicadora de 55g sem álcool etílico.",
      materialLabel: "Ativos uniformizadores",
      material: "Óleo de Rosa Mosqueta + Niacinamida hidratante para a pele delicada das axilas.",
      beneficio: "48h de proteção antitranspirante enquanto hidrata e ajuda a uniformizar o tom das axilas."
    }
  },
  {
    id: "oleo-corporal-paixao-tentadora-100ml",
    nome: "Óleo Corporal Hidratante Desodorante Paixão Tentadora Óleo de Amêndoas 100ml",
    categoria: "Corpo & Banho",
    subcategoria: "Óleo Corporal",
    imagens: [
      "https://down-zl-br.img.susercontent.com/sg-11134201-8259z-mrzwsm7jjxmpb4.webp"
    ],
    precoAtual: 16.90,
    desconto: 15,
    nota: 4.9,
    vendas: "+4 mil vendidos",
    linkShopee: "https://s.shopee.com.br/70MRbuWtR6",
    detalhes: {
      tamanhoLabel: "Volume",
      tamanho: "Frasco de 100ml fácil de aplicar ainda no banho ou com a pele seca.",
      materialLabel: "Fórmula",
      material: "Óleo de Amêndoas nutritivo de toque macio e fragrância marcante.",
      beneficio: "Hidratação 24h deixando a pele iluminada, perfumada e super sedosa."
    }
  },
  {
    id: "sabonete-liquido-granado-glicerina-tradicional-500ml",
    nome: "Sabonete Líquido de Glicerina Granado Suave Corpo e Rosto Pump 500ml",
    categoria: "Corpo & Banho",
    subcategoria: "Banho Suave",
    imagens: [
      "https://down-zl-br.img.susercontent.com/sg-11134201-8259m-mwlltxe0ow00f3.webp"
    ],
    precoAtual: 35.99,
    nota: 4.9,
    vendas: "+4 mil vendidos",
    linkShopee: "https://s.shopee.com.br/9fNCmrmPQb",
    detalhes: {
      tamanhoLabel: "Volume",
      tamanho: "Embalagem econômica de 500ml com válvula pump.",
      materialLabel: "Fórmula hipoalergênica",
      material: "Glicerina vegetal pura com pH da pele — dermatologicamente testado.",
      beneficio: "Limpeza ultradelicada para banho e lavabo que deixa a pele macia e cheirosa."
    }
  },
  {
    id: "hidratante-corporal-tododia-cereja-e-avela-400ml",
    nome: "Creme Desodorante Nutritivo Corporal Tododia Cereja e Avelã 400ml",
    categoria: "Corpo & Banho",
    subcategoria: "Nutrição Prebiótica",
    imagens: [
      "https://down-zl-br.img.susercontent.com/597f0264bda225f089101eeb97650b89.webp"
    ],
    precoAtual: 44.98,
    nota: 4.9,
    vendas: "+4 mil vendidos",
    linkShopee: "https://s.shopee.com.br/8fUfavau41",
    detalhes: {
      tamanhoLabel: "Volume",
      tamanho: "Frasco pump de 400ml de uma das fragrâncias mais amadas do Brasil.",
      materialLabel: "Nutrição inteligente",
      material: "Prebiótico, Manteiga de Cacau e Óleo de Linhaça que se adaptam à sua pele.",
      beneficio: "Pele mais firme, ultramacia e perfumada com notas adocicadas de cereja e avelã."
    }
  },

  // ==================== LOTE 4 — SUPER OFERTAS +50% OFF ====================
  {
    id: "kit-unha-gel-construtor-cabine-uv-led-molde-f1",
    nome: "Kit Unha em Gel Profissional Completo: Gel Construtor + Molde F1 + Lixa + Mini Cabine UV/LED",
    categoria: "Acessórios",
    subcategoria: "Unhas em Gel",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-81ztc-mkcu68fxgd8i8e.webp"
    ],
    precoAtual: 21.90,
    desconto: 66,
    nota: 4.9,
    vendas: "+3 mil vendidos",
    linkShopee: "https://s.shopee.com.br/9AQwL5Nf3k",
    detalhes: {
      tamanhoLabel: "Kit completo",
      tamanho: "Inclui Gel Construtor, Moldes F1 reutilizáveis, Lixa Banana e Mini Cabine UV/LED USB.",
      materialLabel: "Secagem rápida",
      material: "Cabine bivolt USB portátil que catalisa gel, polygel e top coat em segundos.",
      beneficio: "Alongamento de unhas com acabamento de salão sem sair de casa."
    }
  },
  {
    id: "bastao-contorno-iluminador-facial-2-em-1",
    nome: "Bastão de Contorno e Iluminador Facial Cremoso 2 em 1 Ponta Dupla Fácil Esfumado",
    categoria: "Maquiagem",
    subcategoria: "Contorno & Luz",
    imagens: [
      "https://down-zl-br.img.susercontent.com/d7ab25fc863c6939cece75c302d3174e.webp"
    ],
    precoAtual: 9.99,
    desconto: 65,
    nota: 4.9,
    vendas: "+1 mil vendidos",
    linkShopee: "https://s.shopee.com.br/9fNCwCcQb6",
    detalhes: {
      tamanhoLabel: "Praticidade 2 em 1",
      tamanho: "Stick duplo: uma ponta para contorno/bronzer e outra ponta iluminadora/corretiva.",
      materialLabel: "Textura cremosa",
      material: "Desliza suavemente sobre a base sem abrir buracos e esfuma com esponja ou pincel.",
      beneficio: "Esculpe e ilumina os traços do rosto em menos de 1 minuto."
    }
  },
  {
    id: "caneta-delineadora-carimbo-gatinho-ponta-dupla",
    nome: "Caneta Delineadora Carimbo Gatinho Ponta Dupla à Prova d'Água Longa Duração",
    categoria: "Maquiagem",
    subcategoria: "Delineado Fácil",
    imagens: [
      "https://down-zl-br.img.susercontent.com/cn-11134207-820l4-mvl4tc7dvf9ge9.webp"
    ],
    precoAtual: 22.99,
    desconto: 62,
    nota: 4.9,
    vendas: "+3 mil vendidos",
    linkShopee: "https://s.shopee.com.br/1qeLbimGne",
    detalhes: {
      tamanhoLabel: "Ponta dupla",
      tamanho: "De um lado carimbo triangular para o puxadinho gatinho; do outro caneta fina.",
      materialLabel: "Resistência",
      material: "Pigmento ultra preto à prova d'água, suor e lágrimas que não borra.",
      beneficio: "Delineado gatinho simétrico e certeiro em segundos, mesmo para iniciantes."
    }
  },
  {
    id: "espelho-led-mesa-touch-recarregavel-maquiagem",
    nome: "Espelho de Mesa com Luz LED Touch Recarregável USB 3 Tons de Luz e Porta-Joias",
    categoria: "Acessórios",
    subcategoria: "Bancada & Make",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-820ma-mrlapvkd3yti9c.webp"
    ],
    precoAtual: 24.98,
    desconto: 59,
    nota: 4.9,
    vendas: "+800 vendidos",
    linkShopee: "https://s.shopee.com.br/50bNNVFMrt",
    detalhes: {
      tamanhoLabel: "Iluminação 3 tons",
      tamanho: "Luz fria, neutra e quente com ajuste de intensidade por toque na tela e rotação.",
      materialLabel: "Bateria sem fio",
      material: "Recarregável via cabo USB incluso + base organizadora para batons e acessórios.",
      beneficio: "Iluminação frontal perfeita sem sombras para acertar o tom da base e o esfumado."
    }
  },
  {
    id: "kit-massagem-facial-rolo-jade-gua-sha-escova",
    nome: "Kit Massagem Facial Drenagem Linfática: Rolo de Pedra Jade + Gua Sha + Pincel Silicone",
    categoria: "Acessórios",
    subcategoria: "Massagem Facial",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-820lz-moztq380cxdy86.webp"
    ],
    precoAtual: 29.99,
    desconto: 57,
    nota: 4.9,
    vendas: "+1 mil vendidos",
    linkShopee: "https://s.shopee.com.br/907W8oebh4",
    detalhes: {
      tamanhoLabel: "Conteúdo do kit",
      tamanho: "1 Rolo Facial Duplo de Jade + 1 Pedra Gua Sha + 1 Espátula Aplicadora de Máscara.",
      materialLabel: "Toque geladinho",
      material: "Pedra polida natural que pode ser guardada na geladeira para potencializar o efeito.",
      beneficio: "Desincha o rosto pela manhã, alivia tensão mandibular e melhora a absorção de séruns."
    }
  },
  {
    id: "kit-tiara-nuvem-skincare-munhequeiras-atoalhadas",
    nome: "Kit Skincare 4 Peças: Tiara Nuvem Fofinha + Par de Munhequeiras Atoalhadas + Presilha Flor",
    categoria: "Acessórios",
    subcategoria: "Rotina Skincare",
    imagens: [
      "https://down-zl-br.img.susercontent.com/sg-11134201-8259q-msls4bt9id54b2.webp"
    ],
    precoAtual: 15.99,
    desconto: 52,
    nota: 4.9,
    vendas: "+500 vendidos",
    linkShopee: "https://s.shopee.com.br/50bNNOIKiQ",
    detalhes: {
      tamanhoLabel: "Conteúdo do kit",
      tamanho: "1 Tiara Nuvem acolchoada + 2 Munhequeiras absorventes + 1 Presilha de Flor.",
      materialLabel: "Conforto",
      material: "Microfibra atoalhada ultramacia que não aperta a cabeça e absorve a água.",
      beneficio: "Protege o cabelo ao lavar o rosto e impede que a água escorra pelos braços na pia."
    }
  },
  {
    id: "oil-tint-labial-bt-coca-cola-bruna-tavares",
    nome: "Oil Tint Labial Hidratante Coleção BT Coca-Cola — Bruna Tavares",
    categoria: "Maquiagem",
    subcategoria: "Lábios Premium",
    imagens: [
      "https://down-zl-br.img.susercontent.com/sg-11134201-8260p-mlw8fmxkwkjpc6.webp"
    ],
    precoAtual: 34.99,
    desconto: 50,
    nota: 4.9,
    vendas: "+700 vendidos",
    linkShopee: "https://s.shopee.com.br/3VmZapJ7wM",
    detalhes: {
      tamanhoLabel: "Edição especial",
      tamanho: "Embalagem colecionável oficial Bruna Tavares + Coca-Cola.",
      materialLabel: "Lip Oil + Tint",
      material: "Combina brilho espelhado de óleo nutritivo com pigmento tint que tinge suavemente.",
      beneficio: "Lábios super tratados, brilhantes e com corzinha saudável mesmo após o brilho sair."
    }
  },
  {
    id: "hoygi-serum-niacinamida-10-txa-3-acido-hialuronico",
    nome: "Sérum Facial Hoygi Niacinamida 10% + TXA 3% + Ácido Hialurônico Clareador 30ml",
    categoria: "Skincare",
    subcategoria: "Clareador & Uniformizador",
    imagens: [
      "https://down-bs-br.img.susercontent.com/sg-11134201-8257v-mthtim5tf08z6b.webp"
    ],
    precoAtual: 25.60,
    desconto: 77,
    nota: 4.9,
    vendas: "+400 vendidos",
    linkShopee: "https://s.shopee.com.br/3VmZgKM6WH",
    detalhes: {
      tamanhoLabel: "Volume",
      tamanho: "Frasco conta-gotas de 30ml de rápida absorção para uso diário.",
      materialLabel: "Tríade de ativos",
      material: "10% Niacinamida + 3% Ácido Tranexâmico (TXA) + Ácido Hialurônico hidratante.",
      beneficio: "Combate marcas escuras, uniformiza o tom da pele e deixa acabamento glass skin luminoso."
    }
  },
  {
    id: "oleo-vegetal-rosa-mosqueta-rubiginosa-100-puro",
    nome: "Óleo de Rosa Mosqueta Rubiginosa 100% Puro Regenerador Corporal e Facial",
    categoria: "Corpo & Banho",
    subcategoria: "Óleo Regenerador",
    imagens: [
      "https://down-bs-br.img.susercontent.com/sg-11134201-823rq-mpbfebffcbgh76.webp"
    ],
    precoAtual: 11.80,
    desconto: 76,
    nota: 4.9,
    vendas: "+4 mil vendidos",
    linkShopee: "https://s.shopee.com.br/2gDSgk8xRP",
    detalhes: {
      tamanhoLabel: "Uso versátil",
      tamanho: "Frasco conta-gotas puro — pode ser usado puro na pele ou misturado ao seu hidratante.",
      materialLabel: "100% Puro",
      material: "Rico em ácidos graxos essenciais Ômega 3, 6 e 9 e pró-vitamina A.",
      beneficio: "Auxilia na regeneração de estrias, cicatrizes, áreas ressecadas e manchas na pele."
    }
  },
  {
    id: "perfume-feminino-attracione-woman-alta-fixacao",
    nome: "Perfume Feminino Attracione Woman Eau de Parfum Fragrância Envolvente",
    categoria: "Perfumaria",
    subcategoria: "Perfume Feminino",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-7r98o-m9g8de45a3w911.webp"
    ],
    precoAtual: 44.00,
    desconto: 74,
    nota: 4.9,
    vendas: "+1 mil vendidos",
    linkShopee: "https://s.shopee.com.br/4B2GTQ5CNX",
    detalhes: {
      tamanhoLabel: "Apresentação",
      tamanho: "Frasco sofisticado com válvula spray de alta dispersão.",
      materialLabel: "Perfil olfativo",
      material: "Floral Oriental sedutor, intenso e desenvolvido para ocasiões especiais.",
      beneficio: "Alta fixação na pele com rastro marcante que rende elogios."
    }
  },
  {
    id: "creme-ureia-pes-rachados-maos-cotovelos-ressecados",
    nome: "Creme Hidratante Intensivo com Ureia para Pés Rachados, Mãos e Cotovelos",
    categoria: "Corpo & Banho",
    subcategoria: "Hidratação Reparadora",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-820l9-mt8jkxtt1lhffc.webp"
    ],
    precoAtual: 12.99,
    desconto: 63,
    nota: 4.9,
    vendas: "+1 mil vendidos",
    linkShopee: "https://s.shopee.com.br/50bNT0DfXh",
    detalhes: {
      tamanhoLabel: "Ação intensiva",
      tamanho: "Creme concentrado ideal para usar à noite nos calcanhares, joelhos e cotovelos.",
      materialLabel: "Ativo principal",
      material: "Ureia de alto poder umectante e queratolítico suave que amacia a pele espessa.",
      beneficio: "Recupera pés ásperos e rachados devolvendo toque macio já nos primeiros dias."
    }
  },
  {
    id: "kit-2-body-splash-dolce-florata-red-200ml",
    nome: "Kit 2 Body Splash Femininos Dolce + Florata Red 200ml Fragrâncias Marcantes",
    categoria: "Perfumaria",
    subcategoria: "Combo 2 Unidades",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-820lg-mtdyn13q445cbb.webp"
    ],
    precoAtual: 44.00,
    desconto: 56,
    nota: 4.9,
    vendas: "+1 mil vendidos",
    linkShopee: "https://s.shopee.com.br/7pvYq9zh90",
    detalhes: {
      tamanhoLabel: "Conteúdo do kit",
      tamanho: "2 frascos grandes de 200ml cada (total 400ml de perfumação diária).",
      materialLabel: "Duas opções de estilo",
      material: "1 aroma Gourmand Adocicado (Dolce) + 1 Floral Frutado Vibrante (Red).",
      beneficio: "Dois perfumes versáteis pelo preço de um para alternar entre dia e noite."
    }
  },
  {
    id: "protetor-termico-capilar-ultra-liso-antifrizz-120ml",
    nome: "Spray Protetor Térmico Capilar Ultra Liso Brilho Espelhado e Antifrizz 120ml",
    categoria: "Cabelos",
    subcategoria: "Termoativado",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-820m3-mm3g8mlgqv4034.webp"
    ],
    precoAtual: 26.95,
    desconto: 55,
    nota: 4.9,
    vendas: "+1 mil vendidos",
    linkShopee: "https://s.shopee.com.br/40iqH5ONS1",
    detalhes: {
      tamanhoLabel: "Volume",
      tamanho: "Frasco spray de 120ml prático para borrifar nos fios úmidos antes de secar.",
      materialLabel: "Blindagem antiumidade",
      material: "Forma filme leve termoativado pelo calor do secador sem química agressiva.",
      beneficio: "Acelera a escova, bloqueia o frizz da umidade e mantém os fios alinhados por mais tempo."
    }
  },
  {
    id: "espuma-cremosa-limpeza-facial-aloe-vera-dermachem-240ml",
    nome: "Espuma Cremosa de Limpeza Facial com Escova Silicone e Aloe Vera 240ml — Dermachem",
    categoria: "Skincare",
    subcategoria: "Espuma de Limpeza",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-820m3-moptbgink1kw45.webp"
    ],
    precoAtual: 17.54,
    desconto: 51,
    nota: 4.9,
    vendas: "+2 mil vendidos",
    linkShopee: "https://s.shopee.com.br/5LEDrfbaQT",
    detalhes: {
      tamanhoLabel: "Volume",
      tamanho: "Frasco grande de 240ml com válvula formadora de mousse instantânea.",
      materialLabel: "Fórmula calmante",
      material: "Extrato de Aloe Vera (Babosa) hidratante que limpa profundamente sem agredir.",
      beneficio: "Espuma macia que remove resíduos de poluição e maquiagem deixando sensação refrescante."
    }
  },
  {
    id: "spray-liso-cetim-salao-em-casa-termoativado-200ml",
    nome: "Fluido Termoativado Spray Liso Cetim Salão em Casa Protetor Térmico Antifrizz 200ml",
    categoria: "Cabelos",
    subcategoria: "Efeito Desmaia Fios",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-820l5-mtxx2cth0oaq42.webp"
    ],
    precoAtual: 39.90,
    desconto: 50,
    nota: 4.9,
    vendas: "+2 mil vendidos",
    linkShopee: "https://s.shopee.com.br/2LacI1QBUT",
    detalhes: {
      tamanhoLabel: "Volume",
      tamanho: "Frasco spray generoso de 200ml sem enxágue.",
      materialLabel: "Efeito memória",
      material: "Ativado pelo calor do secador ou prancha, selando as cutículas sem pesar.",
      beneficio: "Toque de cetim imediato, proteção térmica até 230°C e brilho espelhado de salão."
    }
  },

  // ==================== LOTE 5 — +5 SUPER DESCONTOS (+50% OFF) ====================
  {
    id: "mascara-facial-coreana-medicube-sheet-mask",
    nome: "Máscara Facial Coreana em Folha Medicube K-Beauty Hidratação & Colágeno",
    categoria: "Skincare",
    subcategoria: "Sheet Mask K-Beauty",
    imagens: [
      "https://down-zl-br.img.susercontent.com/sg-11134207-82628-mkixh9h7b4sja3.webp"
    ],
    precoAtual: 23.00,
    desconto: 77,
    nota: 4.9,
    vendas: "+2 mil vendidos",
    linkShopee: "https://s.shopee.com.br/9KkOAlDZcn",
    detalhes: {
      tamanhoLabel: "Tratamento intensivo",
      tamanho: "Máscara individual embebida em essência concentrada (10 versões disponíveis).",
      materialLabel: "Dermatologia coreana",
      material: "Tecido hipoalergênico de alta aderência com Colágeno, PDRN, Vitamina C ou Centella.",
      beneficio: "Efeito spa de 15 minutos que devolve viço espelhado, firmeza e frescor imediato."
    }
  },
  {
    id: "primer-facial-smooth-blur-glass-hb352-ruby-rose",
    nome: "Primer Facial Smooth Blur Glass Disfarce Óptico de Poros HB352 — Ruby Rose",
    categoria: "Maquiagem",
    subcategoria: "Preparação de Pele",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-820lf-mutpnr93gq9vf8.webp"
    ],
    precoAtual: 9.89,
    desconto: 68,
    nota: 4.9,
    vendas: "+3 mil vendidos",
    linkShopee: "https://s.shopee.com.br/7Aftajwe0w",
    detalhes: {
      tamanhoLabel: "Modelo",
      tamanho: "Primer HB352 linha Glass Ruby Rose para aplicar na zona T antes da base.",
      materialLabel: "Efeito Blur",
      material: "Textura siliconada aveludada que preenche linhas finas e poros abertos.",
      beneficio: "Deixa a pele lisinha tipo filtro e faz a maquiagem durar muito mais sem abrir."
    }
  },
  {
    id: "kit-4-body-splash-victoria-vanilla-love-spell-seduction",
    nome: "Kit 4 Body Splash Femininos Coleção Vanilla, Love Spell, Pure Seduction e Coconut",
    categoria: "Perfumaria",
    subcategoria: "Kit 4 Fragrâncias",
    imagens: [
      "https://down-zl-br.img.susercontent.com/sg-11134201-825zn-mm0k4wk8o3k0b4.webp"
    ],
    precoAtual: 31.90,
    desconto: 66,
    nota: 4.9,
    vendas: "+2 mil vendidos",
    linkShopee: "https://s.shopee.com.br/8po7ZxLviE",
    detalhes: {
      tamanhoLabel: "Conteúdo do kit",
      tamanho: "4 frascos spray perfumados nas fragrâncias mais famosas e desejadas.",
      materialLabel: "Variedade olfativa",
      material: "Baunilha Cremosa, Frutado Floral (Love Spell & Pure Seduction) e Coco Tropical.",
      beneficio: "Um perfume diferente para cada humor ou ocasião saindo por menos de R$ 8 cada."
    }
  },
  {
    id: "mascara-teia-hidratacao-ouro-marroquino-500g-fina-maria",
    nome: "Máscara Capilar Efeito Teia Hidratação Ouro Marroquino Argan 500g — Fina Maria",
    categoria: "Cabelos",
    subcategoria: "Nutrição Marroquina",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-820lg-mu3hyk13qarmf7.webp"
    ],
    precoAtual: 38.97,
    desconto: 51,
    nota: 4.9,
    vendas: "+10 mil vendidos",
    linkShopee: "https://s.shopee.com.br/8VBHBJ20bE",
    detalhes: {
      tamanhoLabel: "Peso líquido",
      tamanho: "Pote profissional de 500g de alto rendimento.",
      materialLabel: "Ativo nobre",
      material: "Óleo de Argan Ouro Marroquino com tecnologia efeito teia ultradeslizante.",
      beneficio: "Nutre profundamente fios opacos e ressecados, devolvendo balanço e brilho dourado."
    }
  },
  {
    id: "kit-presente-body-splash-hidratante-esfoliante-premium",
    nome: "Kit Autocuidado Premium 3 Itens: Body Splash + Hidratante + Esfoliante Corporal",
    categoria: "Corpo & Banho",
    subcategoria: "Kit Presenteável",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134211-820lw-mvmnmlbcopoiaf.webp"
    ],
    precoAtual: 39.89,
    desconto: 50,
    nota: 4.9,
    vendas: "+2 mil vendidos",
    linkShopee: "https://s.shopee.com.br/W8zefZFQN",
    detalhes: {
      tamanhoLabel: "Conteúdo do kit",
      tamanho: "3 produtos combinando na mesma fragrância: Esfoliante + Hidratante + Body Splash.",
      materialLabel: "Opções de aroma",
      material: "Disponível em fragrâncias envolventes frutadas e florais.",
      beneficio: "Rotina completa de banho perfumado em camadas, ótima também para presentear."
    }
  },

  // ==================== LOTE 6 — +50 OFERTAS ACIMA DE 30% OFF ====================
  {
    id: "caneta-sobrancelha-fio-a-fio-4-pontas-prova-dagua",
    nome: "Caneta de Sobrancelha Fio a Fio 4 Pontas à Prova d'Água Efeito Microblading Natural",
    categoria: "Maquiagem",
    subcategoria: "Sobrancelhas",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134211-820l8-ms8njpxdznrb76.webp"
    ],
    precoAtual: 17.98,
    desconto: 80,
    nota: 4.9,
    vendas: "+10 mil vendidos",
    linkShopee: "https://s.shopee.com.br/4B2JoJfpT4",
    detalhes: {
      tamanhoLabel: "Ponta garfo 4D",
      tamanho: "Ponta quádrupla ultrafina que desenha fios realistas imitando pelos naturais.",
      materialLabel: "Fixação 24h",
      material: "Resistente à água e ao suor sem escorrer nem esverdear ao longo do dia.",
      beneficio: "Preenche falhas da sobrancelha em segundos com acabamento super natural."
    }
  },
  {
    id: "batom-matte-veludo-24h-prova-dagua-antiaderente",
    nome: "Batom Matte Aveludado 24 Horas Longa Duração à Prova d'Água Antiaderente",
    categoria: "Maquiagem",
    subcategoria: "Lábios Matte",
    imagens: [
      "https://down-bs-br.img.susercontent.com/sg-11134201-7rcf1-ltbu078h59krc3.webp"
    ],
    precoAtual: 8.75,
    desconto: 76,
    nota: 4.9,
    vendas: "+1 mil vendidos",
    linkShopee: "https://s.shopee.com.br/9pggYtcDQv",
    detalhes: {
      tamanhoLabel: "Acabamento",
      tamanho: "Textura mousse veludo leve que desliza fácil e seca sem repuxar.",
      materialLabel: "Não transfere",
      material: "Fórmula à prova de copos e beijos com alta pigmentação desde a primeira passada.",
      beneficio: "Lábios coloridos e impecáveis do trabalho à festa sem precisar retocar."
    }
  },
  {
    id: "kiko-milano-lip-gloss-brilho-espelhado",
    nome: "Gloss Labial KIKO Milano 3D Hydra Brilho Intenso Efeito Espelhado Confortável",
    categoria: "Maquiagem",
    subcategoria: "Lábios Importados",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-820lz-mrvsdy9mcp3bc0.webp"
    ],
    precoAtual: 23.88,
    desconto: 73,
    nota: 4.9,
    vendas: "+3 mil vendidos",
    linkShopee: "https://s.shopee.com.br/9AQzlfN9gV",
    detalhes: {
      tamanhoLabel: "Aplicador macio",
      tamanho: "Ponteira aveludada de precisão que deposita a medida exata de brilho.",
      materialLabel: "Textura 3D",
      material: "Fórmula emoliente suave que não escorre pelas linhas e não deixa os lábios grudentos.",
      beneficio: "Efeito vidro sofisticado com reflexos luminosos que valorizam qualquer tom de pele."
    }
  },
  {
    id: "batom-magico-colorido-hidratante-bella-femme",
    nome: "Batom Mágico Hidratante Muda de Cor conforme pH Labial 24h — Bella Femme",
    categoria: "Maquiagem",
    subcategoria: "Lip Tint & Hidratação",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134201-820lc-mqyqbxq5pts51f.webp"
    ],
    precoAtual: 5.98,
    desconto: 70,
    nota: 4.9,
    vendas: "+3 mil vendidos",
    linkShopee: "https://s.shopee.com.br/4B2JoTozMw",
    detalhes: {
      tamanhoLabel: "Tecnologia pH",
      tamanho: "Bala compacta clássica que reage ao pH da pele criando um tom rosado único.",
      materialLabel: "Fixação tint",
      material: "Pigmento de longa fixação com ação emoliente que hidrata os lábios.",
      beneficio: "Corzinha natural de saúde que dura o dia inteiro gastando menos de R$ 6."
    }
  },
  {
    id: "paleta-facial-3-em-1-iluminador-blush-contorno-glow",
    nome: "Paleta Facial Compacta 3 em 1: Iluminador, Blush e Contorno Glow Alta Pigmentação",
    categoria: "Maquiagem",
    subcategoria: "Pele Iluminada",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-820me-mrtw0emb1kau94.webp"
    ],
    precoAtual: 21.99,
    desconto: 68,
    nota: 4.9,
    vendas: "+100 vendidos",
    linkShopee: "https://s.shopee.com.br/7AfvNwniUl",
    detalhes: {
      tamanhoLabel: "Trio essencial",
      tamanho: "Estojo compacto com os 3 passos de acabamento da pele no mesmo lugar.",
      materialLabel: "Textura fina",
      material: "Pó acetinado fácil de construir camadas sem marcar poros.",
      beneficio: "Economiza espaço na nécessaire entregando contorno, corado e glow radiante."
    }
  },
  {
    id: "lapis-sobrancelha-liquido-definicao-natural-prova-dagua",
    nome: "Delineador Líquido de Sobrancelhas Definição Natural Longa Duração à Prova d'Água",
    categoria: "Maquiagem",
    subcategoria: "Design de Sobrancelhas",
    imagens: [
      "https://down-bs-br.img.susercontent.com/sg-11134201-82620-mkjr5fqpg26e40.webp"
    ],
    precoAtual: 11.99,
    desconto: 63,
    nota: 4.9,
    vendas: "+10 mil vendidos",
    linkShopee: "https://s.shopee.com.br/3B9mcSAuWp",
    detalhes: {
      tamanhoLabel: "Traço preciso",
      tamanho: "Aplicador anatômico fácil de controlar para desenhar do início à cauda.",
      materialLabel: "Secagem rápida",
      material: "Fórmula resistente à umidade e oleosidade da pele.",
      beneficio: "Sobrancelhas alinhadas e definidas o dia todo sem borrar."
    }
  },
  {
    id: "paleta-iluminadores-famoty-champagne-4-cores",
    nome: "Paleta de Iluminadores Faciais Famoty Champagne Glow 4 Cores Cintilantes",
    categoria: "Maquiagem",
    subcategoria: "Iluminador",
    imagens: [
      "https://down-bs-br.img.susercontent.com/sg-11134201-7rfhl-m3xavu6c1e8bf6.webp"
    ],
    precoAtual: 23.90,
    desconto: 46,
    nota: 4.9,
    vendas: "+1 mil vendidos",
    linkShopee: "https://s.shopee.com.br/6VQEah47ld",
    detalhes: {
      tamanhoLabel: "4 tons luminosos",
      tamanho: "Quarteto versátil com tons champagne, perolado, rosé e dourado quente.",
      materialLabel: "Brilho espelhado",
      material: "Textura amanteigada sem partículas grossas de glitter — serve também como sombra.",
      beneficio: "Realça têmporas, ponta do nariz e canto interno dos olhos com glow sofisticado."
    }
  },
  {
    id: "bb-cream-cushion-base-corretivo-esponja-cogumelo",
    nome: "BB Cream Cushion Base e Corretivo Hidratante com Aplicador Esponja Cogumelo",
    categoria: "Maquiagem",
    subcategoria: "Base Cushion",
    imagens: [
      "https://down-bs-br.img.susercontent.com/sg-11134201-822yk-mo94qpmn0j5y3a.webp"
    ],
    precoAtual: 31.99,
    desconto: 36,
    nota: 4.9,
    vendas: "+8 mil vendidos",
    linkShopee: "https://s.shopee.com.br/115I2V0L8P",
    detalhes: {
      tamanhoLabel: "Kit completo",
      tamanho: "Pote Cushion almofadado + Esponja Cogumelo 360° macia com cabo.",
      materialLabel: "Cobertura inteligente",
      material: "Fórmula hidratante respirável que uniformiza vermelhidão, manchas e poros.",
      beneficio: "Pele pronta em 30 segundos com acabamento viçoso natural sem pesar."
    }
  },
  {
    id: "henna-pronta-design-sobrancelhas-15g",
    nome: "Henna em Gel Pronta para Uso Design de Sobrancelhas Fácil Aplicação 15g",
    categoria: "Maquiagem",
    subcategoria: "Henna Sobrancelhas",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-820ls-msa9tarhtpmvac.webp"
    ],
    precoAtual: 22.95,
    desconto: 34,
    nota: 4.9,
    vendas: "+3 mil vendidos",
    linkShopee: "https://s.shopee.com.br/9KkPxp8DHz",
    detalhes: {
      tamanhoLabel: "Peso líquido",
      tamanho: "Bisnaga de 15g pronta para aplicar — dispensa misturar fixador ou água oxigenada.",
      materialLabel: "Rendimento",
      material: "Rende dezenas de aplicações com pigmentação uniforme na pele e nos fios.",
      beneficio: "Design de sobrancelhas profissional em casa em poucos minutos."
    }
  },
  {
    id: "celimax-creme-iluminador-poros-manchas-escuras-35ml",
    nome: "Creme Facial Coreano Celimax Pore + Dark Spot Brightening Clareador de Manchas 35ml",
    categoria: "Skincare",
    subcategoria: "Clareador K-Beauty",
    imagens: [
      "https://down-bs-br.img.susercontent.com/sg-11134201-8258j-mun7ke2dhu6edd.webp"
    ],
    precoAtual: 26.19,
    desconto: 80,
    nota: 4.9,
    vendas: "+600 vendidos",
    linkShopee: "https://s.shopee.com.br/5VXhOt2rRB",
    detalhes: {
      tamanhoLabel: "Volume",
      tamanho: "Bisnaga de 35ml da marca dermatológica coreana Celimax.",
      materialLabel: "Ativos K-Beauty",
      material: "Ácido Tranexâmico + Niacinamida + Melazero de textura leve sem perfume.",
      beneficio: "Atua diretamente em manchas escuras, melasma leve e aparência de poros dilatados."
    }
  },
  {
    id: "serum-mix-01-antioleosidade-poros-manchas",
    nome: "Sérum Facial Mix-01 Antioleosidade Redutor de Poros e Clareador de Marcas 30ml",
    categoria: "Skincare",
    subcategoria: "Pele Oleosa & Acneica",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-820m1-mq2ga1jkrocgae.webp"
    ],
    precoAtual: 34.88,
    desconto: 78,
    nota: 4.9,
    vendas: "+5 mil vendidos",
    linkShopee: "https://s.shopee.com.br/1Li8RNEbfh",
    detalhes: {
      tamanhoLabel: "Volume",
      tamanho: "Frasco conta-gotas de 30ml para rotina noturna e diurna.",
      materialLabel: "Multiativo",
      material: "Combinação sinérgica de Niacinamida, Ácido Glicólico, Ácido Tranexâmico e Salicílico.",
      beneficio: "Controla a oleosidade excessiva, afina a textura da pele e clareia marcas de espinhas."
    }
  },
  {
    id: "numbuzin-no9-nad-bio-lifting-essence-kbeauty",
    nome: "Essência Facial Coreana Numbuzin No.9 NAD+ Bio Lifting-sil Firmeza & Peptídeos",
    categoria: "Skincare",
    subcategoria: "Anti-Idade K-Beauty",
    imagens: [
      "https://down-bs-br.img.susercontent.com/sg-11134207-8259c-mwatfyn54lqca3.webp"
    ],
    precoAtual: 92.05,
    desconto: 72,
    nota: 4.9,
    vendas: "+2 mil vendidos",
    linkShopee: "https://s.shopee.com.br/5Aur0Q99lP",
    detalhes: {
      tamanhoLabel: "Apresentação",
      tamanho: "Frasco pump K-Beauty Numbuzin Nº 9 — sucesso absoluto de firmeza facial.",
      materialLabel: "50 Peptídeos + NAD+",
      material: "Bio-lifting com NAD+ antioxidante e complexo concentrado de 50 peptídeos.",
      beneficio: "Melhora a elasticidade, preenche linhas de expressão e devolve contorno firme ao rosto."
    }
  },
  {
    id: "hidrabene-serum-ghk-cu-peptideo-cobre-firmeza",
    nome: "Sérum Facial Hidrabene GHK-Cu Peptídeo de Cobre Firmeza e Densidade da Pele",
    categoria: "Skincare",
    subcategoria: "Peptídeos Pró-Colágeno",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-820lb-mul5tmdl5eyob2.webp"
    ],
    precoAtual: 79.90,
    desconto: 67,
    nota: 4.9,
    vendas: "+2 mil vendidos",
    linkShopee: "https://s.shopee.com.br/9KkPy4xh6D",
    detalhes: {
      tamanhoLabel: "Alta concentração",
      tamanho: "Frasco conta-gotas com coloração azul natural própria do Peptídeo de Cobre puro.",
      materialLabel: "700 Nano Peptídeos",
      material: "GHK-Cu + nanopeptídeos regeneradores dermatologicamente testados.",
      beneficio: "Estimula colágeno, repara a pele sensibilizada e reduz rugas finas com toque sedoso."
    }
  },
  {
    id: "protetor-solar-anasol-clareador-fps90-oil-free-60g",
    nome: "Protetor Solar Facial Anasol Clareador FPS 90 Antimanchas Toque Seco Oil-Free 60g",
    categoria: "Skincare",
    subcategoria: "Proteção Extrema FPS 90",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-820lz-mt6s5eywqn7p9b.webp"
    ],
    precoAtual: 49.90,
    desconto: 57,
    nota: 4.9,
    vendas: "+3 mil vendidos",
    linkShopee: "https://s.shopee.com.br/AAJWxYDnxa",
    detalhes: {
      tamanhoLabel: "Peso líquido",
      tamanho: "Bisnaga de 60g (20% mais produto que os protetores faciais comuns de 50g).",
      materialLabel: "FPS 90 + Niacinamida",
      material: "Dupla proteção UVA/UVB altíssima com Niacinamida clareadora e Aloe Vera.",
      beneficio: "Indispensável para quem trata melasma ou manchas e precisa de bloqueio solar máximo."
    }
  },
  {
    id: "protetor-solar-facial-com-cor-fps50-toque-seco-sunless",
    nome: "Protetor Solar Facial com Cor Efeito Base Natural Toque Seco FPS 50 — Sunless",
    categoria: "Skincare",
    subcategoria: "Protetor com Cor",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-820le-mw1ld5yb82yo65.webp"
    ],
    precoAtual: 35.98,
    desconto: 40,
    nota: 4.9,
    vendas: "+1 mil vendidos",
    linkShopee: "https://s.shopee.com.br/7KzLaLT3kx",
    detalhes: {
      tamanhoLabel: "Praticidade 2 em 1",
      tamanho: "Substitui a base no dia a dia protegendo contra sol e luz azul de telas.",
      materialLabel: "Toque aveludado",
      material: "Fórmula oil-free resistente à água que controla o brilho sem craquelar.",
      beneficio: "Uniformiza imperfeições na hora enquanto previne o fotoenvelhecimento."
    }
  },
  {
    id: "celimax-vita-a-retinal-shot-tightening-booster-15ml",
    nome: "Booster Coreano Celimax The Vita-A Retinal Shot Poros & Linhas Finas 15ml",
    categoria: "Skincare",
    subcategoria: "Retinal Coreano",
    imagens: [
      "https://down-bs-br.img.susercontent.com/sg-11134207-825ai-mr9pynhmd43k22.webp"
    ],
    precoAtual: 136.50,
    desconto: 38,
    nota: 4.9,
    vendas: "+10 mil vendidos",
    linkShopee: "https://s.shopee.com.br/115I2lBTY6",
    detalhes: {
      tamanhoLabel: "Tratamento noturno",
      tamanho: "Bisnaga concentrada de 15ml — viral global de renovação celular K-Beauty.",
      materialLabel: "Retinal Lipossomal + Matrixyl",
      material: "0,1% de Retinal puro (mais rápido que o retinol tradicional) + 3% Matrixyl.",
      beneficio: "Refina poros abertos, alisa textura irregular e firma linhas de expressão."
    }
  },
  {
    id: "kit-principia-2-protetores-solares-ps01-ps05",
    nome: "Kit Duplo Protetor Solar Facial Principia: PS-01 Fluido FPS 60 + PS-05 FPS 70",
    categoria: "Skincare",
    subcategoria: "Combo Proteção Solar",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-820la-mmt07g0rint06e.webp"
    ],
    precoAtual: 75.59,
    desconto: 30,
    nota: 4.9,
    vendas: "+4 mil vendidos",
    linkShopee: "https://s.shopee.com.br/1qeP2EsOiv",
    detalhes: {
      tamanhoLabel: "Conteúdo do kit",
      tamanho: "2 protetores faciais Principia completos (PS-01 FPS 60 + PS-05 FPS 70).",
      materialLabel: "Toque seco fluido",
      material: "Com Niacinamida, sem fragrância, não arde os olhos e não deixa rastro branco.",
      beneficio: "Estoque de proteção solar dermatológica para meses com desconto no combo."
    }
  },
  {
    id: "kit-principia-antiacne-essencial-4-produtos",
    nome: "Kit Completo Antiacne Principia 4 Passos: Gel Limpeza + Hidratante + Mix-01 + Protetor FPS 60",
    categoria: "Skincare",
    subcategoria: "Rotina Antiacne 4x",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-820lp-mmsy97ne6q6c38.webp"
    ],
    precoAtual: 179.18,
    desconto: 30,
    nota: 4.9,
    vendas: "+2 mil vendidos",
    linkShopee: "https://s.shopee.com.br/70MVBjhWnI",
    detalhes: {
      tamanhoLabel: "Rotina completa",
      tamanho: "4 produtos full-size: Gel GL-01 + Gel Hidratante GH-01 + Sérum Mix-01 + Protetor PS-01.",
      materialLabel: "Protocolo dermatológico",
      material: "Ácido Salicílico, Niacinamida, Ácido Glicólico, Hialurônico e FPS 60 toque seco.",
      beneficio: "Todos os passos de manhã e noite reunidos para controlar acne, cravos e oleosidade."
    }
  },
  {
    id: "kit-wella-invigo-nutri-enrich-profissional-litro",
    nome: "Kit Salão Wella Professionals Invigo Nutri-Enrich Shampoo + Condicionador + Válvulas",
    categoria: "Cabelos",
    subcategoria: "Salão Profissional",
    imagens: [
      "https://down-bs-br.img.susercontent.com/sg-11134201-7rdx0-m15pe0s36kro6c.webp"
    ],
    precoAtual: 329.00,
    desconto: 63,
    nota: 4.9,
    vendas: "+7 mil vendidos",
    linkShopee: "https://s.shopee.com.br/5LEHCmGB6f",
    detalhes: {
      tamanhoLabel: "Tamanho profissional",
      tamanho: "Kit Wella Invigo Nutri-Enrich completo acompanhado das válvulas pump dosadoras.",
      materialLabel: "Goji Berry + Vitamina E",
      material: "Complexo Nutri-Enrich com Ácido Oleico, Pantenol e Goji Berry.",
      beneficio: "Nutrição imediata de alto padrão que transforma cabelos secos em fios de seda."
    }
  },
  {
    id: "oleo-capilar-superpoderoso-forever-liss-7ml",
    nome: "Óleo Capilar Reparador Superpoderoso Ai Que Hidratada! Brilho & Pontas — Forever Liss",
    categoria: "Cabelos",
    subcategoria: "Dose Reparadora",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134201-820la-mqyb1k15t4at2b.webp"
    ],
    precoAtual: 9.90,
    desconto: 60,
    nota: 4.9,
    vendas: "+2 mil vendidos",
    linkShopee: "https://s.shopee.com.br/8AYSa2zRel",
    detalhes: {
      tamanhoLabel: "Tamanho bolsa",
      tamanho: "Frasco compacto de 7ml perfeito para levar na bolsa ou potencializar máscaras.",
      materialLabel: "Zero frizz",
      material: "Blend concentrado de silicones nobres e óleos nutritivos leves.",
      beneficio: "Alinha fios arrepiados na hora e perfuma o cabelo por menos de R$ 10."
    }
  },
  {
    id: "kit-capilar-mix-silicone-soul-3-itens-turbo",
    nome: "Kit Capilar Mix de Silicone Soul 3 Itens: Shampoo Turbo + Condicionador + Máscara",
    categoria: "Cabelos",
    subcategoria: "Kit Brilho Espelhado",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-820m1-mr91da96uccn1a.webp"
    ],
    precoAtual: 28.54,
    desconto: 52,
    nota: 4.9,
    vendas: "+3 mil vendidos",
    linkShopee: "https://s.shopee.com.br/4fyaPYN7Io",
    detalhes: {
      tamanhoLabel: "Conteúdo do kit",
      tamanho: "Trio completo de lavagem e tratamento: Shampoo + Condicionador + Máscara.",
      materialLabel: "Selagem de cutículas",
      material: "Mix de silicones protetores que formam película luminosa antiumidade.",
      beneficio: "Cabelo soltinho, desembaraçado e muito brilhante gastando menos de R$ 30 no trio."
    }
  },
  {
    id: "mini-mascaras-tratamento-capilar-40g-forever-liss",
    nome: "Sachê Mini Máscara de Tratamento Capilar Concentrada 40g — Forever Liss",
    categoria: "Cabelos",
    subcategoria: "Dose de Tratamento",
    imagens: [
      "https://down-bs-br.img.susercontent.com/sg-11134201-7qvex-lf15as3a3kr0db.webp"
    ],
    precoAtual: 9.90,
    desconto: 50,
    nota: 4.9,
    vendas: "+2 mil vendidos",
    linkShopee: "https://s.shopee.com.br/7AfvOClW1x",
    detalhes: {
      tamanhoLabel: "Peso líquido",
      tamanho: "Embalagem de 40g (rende de 2 a 4 aplicações conforme o comprimento dos fios).",
      materialLabel: "Linhas campeãs",
      material: "Fórmulas profissionais Forever Liss ótimas para testar ou levar em viagens.",
      beneficio: "Hidratação potente de salão com preço acessível de achadinho."
    }
  },
  {
    id: "bastao-cera-modeladora-cabelo-baby-hair-kit-pentes",
    nome: "Bastão de Cera Capilar Modeladora Hair Wax Stick 75g Antifrizz + Kit 3 Pentes",
    categoria: "Cabelos",
    subcategoria: "Penteados & Sleek Hair",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-820lu-mpottqtld535ba.webp"
    ],
    precoAtual: 24.04,
    desconto: 39,
    nota: 4.9,
    vendas: "+7 mil vendidos",
    linkShopee: "https://s.shopee.com.br/A006lMG52m",
    detalhes: {
      tamanhoLabel: "Kit penteado limpo",
      tamanho: "1 Bastão de Cera 75g + 3 Pentes de precisão para dividir, polir e estilizar baby hair.",
      materialLabel: "Sem efeito duro",
      material: "Cera nutritiva flexível que alinha fios novos sem deixar resíduos brancos de gel.",
      beneficio: "O segredo do coque e rabo de cavalo alinhado impecável estilo clean girl."
    }
  },
  {
    id: "btx-capilar-volume-zero-forever-liss-250g",
    nome: "Máscara Alinhadora Btx Capilar Volume Zero Sem Formol Antifrizz 250g — Forever Liss",
    categoria: "Cabelos",
    subcategoria: "Alinhamento Térmico",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-7r98o-m5ec1rkusnlxe2.webp"
    ],
    precoAtual: 52.90,
    desconto: 34,
    nota: 4.9,
    vendas: "+2 mil vendidos",
    linkShopee: "https://s.shopee.com.br/907ZZZiw7u",
    detalhes: {
      tamanhoLabel: "Peso líquido",
      tamanho: "Pote de 250g livre de formol e sem cheiro forte.",
      materialLabel: "Óleo de Argan, Coco e Karité",
      material: "Rico em ácidos orgânicos e manteigas nutritivas que selam a fibra capilar.",
      beneficio: "Reduz o volume excessivo, disciplina o frizz e devolve maciez profunda."
    }
  },
  {
    id: "spray-bye-bye-volume-no-frizz-forever-liss-200ml",
    nome: "Spray Fluido Termoativado Bye Bye Volume e No Frizz Liso Mágico 200ml — Forever Liss",
    categoria: "Cabelos",
    subcategoria: "Finalizador Antifrizz",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-7r98o-m4ubus6gp3n6fa.webp"
    ],
    precoAtual: 45.90,
    desconto: 34,
    nota: 4.9,
    vendas: "+1 mil vendidos",
    linkShopee: "https://s.shopee.com.br/7VIlmot2ya",
    detalhes: {
      tamanhoLabel: "Volume",
      tamanho: "Spray de 200ml livre de química — quanto mais usa, mais alinhado o fio fica.",
      materialLabel: "Óleo de Dendê e Pistache",
      material: "Nutrição leve com proteção térmica contra secador e chapinha.",
      beneficio: "Bloqueia a umidade por dias e facilita a escova pela metade do tempo."
    }
  },
  {
    id: "mascara-sos-reconstrucao-antiquebra-forever-liss-250g",
    nome: "Máscara Capilar SOS Reconstrução Antiemborrachamento Pós-Química 250g — Forever Liss",
    categoria: "Cabelos",
    subcategoria: "UTI Capilar",
    imagens: [
      "https://down-bs-br.img.susercontent.com/sg-11134201-8258p-mqxfypkggxz6ac.webp"
    ],
    precoAtual: 34.90,
    desconto: 34,
    nota: 4.9,
    vendas: "+1 mil vendidos",
    linkShopee: "https://s.shopee.com.br/1BOiFBUUe1",
    detalhes: {
      tamanhoLabel: "Ação em 5 minutos",
      tamanho: "Pote de 250g desenvolvido para socorrer cabelos elásticos e fragilizados.",
      materialLabel: "Colágeno + Queratina + Óleo de Moringa",
      material: "Reposição imediata de proteínas e aminoácidos estruturais do fio.",
      beneficio: "Cessa a quebra e o efeito chiclete após luzes, progressiva ou tintura."
    }
  },
  {
    id: "kit-5-produtos-sos-cachos-salon-line-completo",
    nome: "Kit Completo 5 Produtos SOS Cachos: Shampoo + Condicionador + Máscara + Ativador + Creme",
    categoria: "Cabelos",
    subcategoria: "Cachos Definidos",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-81ztc-mjzueege6fwgeb.webp"
    ],
    precoAtual: 77.60,
    desconto: 30,
    nota: 4.9,
    vendas: "+1 mil vendidos",
    linkShopee: "https://s.shopee.com.br/6q34zXNbA9",
    detalhes: {
      tamanhoLabel: "Linha completa 5x",
      tamanho: "5 produtos coordenados para lavar, hidratar, desembaraçar e definir cachos.",
      materialLabel: "Fórmula suave hipoalergênica",
      material: "Hidratação delicada que define ondas, cachos e crespos sem pesar.",
      beneficio: "Cachos macios, cheirosos, sem nós e com definição duradoura."
    }
  },
  {
    id: "kit-5-body-splash-arabes-spray-60ml-colecao",
    nome: "Kit 5 Perfumes Body Splash Fragrâncias Árabes Famosas Spray 60ml Alta Fixação",
    categoria: "Perfumaria",
    subcategoria: "Coleção 5 Árabes",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-820lo-mto8p1jbhptsec.webp"
    ],
    precoAtual: 34.89,
    desconto: 70,
    nota: 4.9,
    vendas: "+1 mil vendidos",
    linkShopee: "https://s.shopee.com.br/4VfADMpilZ",
    detalhes: {
      tamanhoLabel: "5 frascos no kit",
      tamanho: "5 sprays portáteis de 60ml cada (300ml no total) inspirados na alta perfumaria árabe.",
      materialLabel: "Notas amadeiradas e especiadas",
      material: "Fragrâncias intensas, modernas e ideais também para presentear.",
      beneficio: "Cinco opções de perfumes marcantes saindo por menos de R$ 7 cada unidade."
    }
  },
  {
    id: "perfumes-arabes-importados-bolso-15ml-nagoia",
    nome: "Perfume de Bolso Inspirações Árabes e Importadas Alta Fixação 15ml — Nagoia",
    categoria: "Perfumaria",
    subcategoria: "Perfume de Bolsa",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-820m0-mvp5y2mm3fnmc2.webp"
    ],
    precoAtual: 16.99,
    desconto: 62,
    nota: 4.9,
    vendas: "+1 mil vendidos",
    linkShopee: "https://s.shopee.com.br/50bQoI115o",
    detalhes: {
      tamanhoLabel: "Tamanho portátil",
      tamanho: "Frasco spray de vidro 15ml que cabe até na menor bolsa de festa.",
      materialLabel: "Essência concentrada",
      material: "Inspirado nos perfumes árabes e importados mais vendidos do momento.",
      beneficio: "Perfeito para testar novas fragrâncias ou reaplicar fora de casa."
    }
  },
  {
    id: "perfume-contratipo-importados-alta-fixacao-30ml",
    nome: "Perfume Eau de Parfum Inspirado em Importados Clássicos Alta Fixação 30ml",
    categoria: "Perfumaria",
    subcategoria: "Inspiração Importados",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-7r98o-mddb35uq4rnl31.webp"
    ],
    precoAtual: 29.40,
    desconto: 51,
    nota: 4.9,
    vendas: "+2 mil vendidos",
    linkShopee: "https://s.shopee.com.br/8AYSa8o5LW",
    detalhes: {
      tamanhoLabel: "Volume",
      tamanho: "Frasco spray de 30ml com excelente rendimento diário.",
      materialLabel: "Concentração EDP",
      material: "Diversas opções femininas e masculinas consagradas com ótima projeção.",
      beneficio: "Cheiro de perfume importado famoso por uma fração do valor."
    }
  },
  {
    id: "kit-4-body-splash-arabe-soul-200ml-feminino",
    nome: "Kit 4 Body Splash Femininos Perfumaria Árabe Soul 200ml Desodorante Colônia",
    categoria: "Perfumaria",
    subcategoria: "Combo 4x 200ml",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-820m4-moimwija68064c.webp"
    ],
    precoAtual: 49.90,
    desconto: 49,
    nota: 4.9,
    vendas: "+3 mil vendidos",
    linkShopee: "https://s.shopee.com.br/2BHFR4pnuc",
    detalhes: {
      tamanhoLabel: "Conteúdo gigante",
      tamanho: "4 frascos grandes de 200ml cada (800ml totais de body splash árabe).",
      materialLabel: "Perfumaria oriental",
      material: "Notas florais, frutadas, âmbar e baunilha de longa duração na pele.",
      beneficio: "Quatro fragrâncias luxuosas saindo a R$ 12,47 cada frasco de 200ml."
    }
  },
  {
    id: "perfume-arabe-intense-men-edp-100ml",
    nome: "Perfume Árabe Intense Eau de Parfum 100ml Fragrância Marcante sofisticada",
    categoria: "Perfumaria",
    subcategoria: "Eau de Parfum 100ml",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-81ztc-mj5z1khce5mu54.webp"
    ],
    precoAtual: 26.89,
    desconto: 46,
    nota: 4.9,
    vendas: "+1 mil vendidos",
    linkShopee: "https://s.shopee.com.br/9AQzlwgLGi",
    detalhes: {
      tamanhoLabel: "Volume",
      tamanho: "Frasco imponente de 100ml em apresentação presenteável.",
      materialLabel: "Notas envolventes",
      material: "Acordes aromáticos especiados com fundo ambarado elegante.",
      beneficio: "Ótima opção de presente sofisticado com fixação surpreendente."
    }
  },
  {
    id: "kit-2-perfumes-luxo-presente-casal-elegante",
    nome: "Kit 2 Perfumes Luxo Ele & Ela Fragrâncias Clássicas Presente Casal Elegante",
    categoria: "Perfumaria",
    subcategoria: "Kit Presente Duplo",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-820me-mqwbvnl6c2ys1d.webp"
    ],
    precoAtual: 32.90,
    desconto: 45,
    nota: 4.9,
    vendas: "+1 mil vendidos",
    linkShopee: "https://s.shopee.com.br/1Ckr8EQn3",
    detalhes: {
      tamanhoLabel: "Conteúdo do kit",
      tamanho: "2 perfumes completos (1 feminino floral doce elegante + 1 masculino amadeirado).",
      materialLabel: "Apresentação luxo",
      material: "Frascos em vidro lapidado inspirados em grandes clássicos da perfumaria.",
      beneficio: "Dois perfumes elegantes em um único pedido com excelente custo-benefício."
    }
  },
  {
    id: "miniatura-brand-collection-original-25ml-colecionavel",
    nome: "Perfume Miniatura Brand Collection Original 25ml Frasco Colecionável Eau de Parfum",
    categoria: "Perfumaria",
    subcategoria: "Miniatura de Luxo",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-820lu-msvpdmxtz4sne3.webp"
    ],
    precoAtual: 38.90,
    desconto: 45,
    nota: 4.9,
    vendas: "+1 mil vendidos",
    linkShopee: "https://s.shopee.com.br/3B9mcxSm4h",
    detalhes: {
      tamanhoLabel: "Volume",
      tamanho: "Miniatura de luxo de 25ml com design encantador para penteadeira ou bolsa.",
      materialLabel: "Brand Collection Original",
      material: "Alta concentração de essência fiel às fragrâncias internacionais mais amadas.",
      beneficio: "Decora a bancada e entrega perfumação intensa durante horas."
    }
  },
  {
    id: "kit-4-body-splash-arabe-luxury-attaff-rose-rouge",
    nome: "Kit 4 Body Splash Árabe Luxury Collection: Rose, Royal Blanc, Allibah e Rouge",
    categoria: "Perfumaria",
    subcategoria: "Coleção Luxury 4x",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-820lm-mlnjovwekr2dd2.webp"
    ],
    precoAtual: 59.99,
    desconto: 38,
    nota: 4.9,
    vendas: "+3 mil vendidos",
    linkShopee: "https://s.shopee.com.br/70MVBxbOJt",
    detalhes: {
      tamanhoLabel: "4 fragrâncias premium",
      tamanho: "Quarteto completo inspirado nos ícones Royal Blanc, Sabah, Yara Rose e Rouge.",
      materialLabel: "Alta perfumação",
      material: "Névoa perfumada envolvente para usar após o banho ou em camadas com hidratante.",
      beneficio: "Coleção árabe completa para variar todos os dias da semana."
    }
  },
  {
    id: "creme-corporal-termoativo-estrias-celulite-popozuda-200g",
    nome: "Creme Corporal Termoativo Firmador Anticelulite e Estrias Popozuda 200g",
    categoria: "Corpo & Banho",
    subcategoria: "Massagem & Firmeza",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-820l7-mu2f856jdx4y80.webp"
    ],
    precoAtual: 69.90,
    desconto: 56,
    nota: 4.9,
    vendas: "+6 mil vendidos",
    linkShopee: "https://s.shopee.com.br/7fcBzOhDJc",
    detalhes: {
      tamanhoLabel: "Peso líquido",
      tamanho: "Pote de 200g de alto rendimento para massagem modeladora localizada.",
      materialLabel: "Ação termoativa",
      material: "Ativa a microcirculação local com aquecimento estimulante e ativos firmadores.",
      beneficio: "Melhora a textura casca de laranja, firma a pele e potencializa seus cuidados corporais."
    }
  },
  {
    id: "esfoliante-corpo-rosto-labotrat-dia-a-dia-300g",
    nome: "Esfoliante Corporal e Facial Labotrat Dia a Dia Frutas Perfumadas 300g",
    categoria: "Corpo & Banho",
    subcategoria: "Esfoliação Labotrat",
    imagens: [
      "https://down-bs-br.img.susercontent.com/sg-11134201-7rdyo-m0dlsnnjp4jy8b.webp"
    ],
    precoAtual: 29.90,
    desconto: 50,
    nota: 4.9,
    vendas: "+400 vendidos",
    linkShopee: "https://s.shopee.com.br/W91S5cSg8",
    detalhes: {
      tamanhoLabel: "Peso líquido",
      tamanho: "Pote de 300g do esfoliante queridinho das redes sociais (diversos aromas).",
      materialLabel: "Esfoliação nutritiva",
      material: "Base cremosa que renova sem ressecar e perfuma o banheiro inteiro.",
      beneficio: "Deixa a pele com toque de pêssego, luminosa e pronta para absorver o hidratante."
    }
  },
  {
    id: "kit-3-unidades-nivea-oleo-banho-hidratante-600ml",
    nome: "Combo Econômico 3 Unidades NIVEA Sabonete Líquido Óleo de Banho (3x 200ml)",
    categoria: "Corpo & Banho",
    subcategoria: "Combo 3 Unidades",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-81z1k-mdxpz4z0lwjk53.webp"
    ],
    precoAtual: 89.90,
    desconto: 47,
    nota: 4.9,
    vendas: "+9 mil vendidos",
    linkShopee: "https://s.shopee.com.br/5fr7beHB20",
    detalhes: {
      tamanhoLabel: "Estoque econômico",
      tamanho: "Pack fechado com 3 frascos originais de 200ml cada (600ml totais).",
      materialLabel: "55% Óleos Naturais",
      material: "Limpa suavemente formando espuma sedosa que hidrata ainda debaixo do chuveiro.",
      beneficio: "Melhor preço por unidade para não deixar faltar o óleo de banho favorito da NIVEA."
    }
  },
  {
    id: "kit-6-sabonetes-barra-dove-original-hidratante",
    nome: "Kit 6 Sabonetes em Barra Hidratantes Dove Original com 1/4 de Creme Hidratante",
    categoria: "Corpo & Banho",
    subcategoria: "Banho Cremoso",
    imagens: [
      "https://down-bs-br.img.susercontent.com/sg-11134201-7rd3l-lul1ihd4zymxd3.webp"
    ],
    precoAtual: 24.99,
    desconto: 45,
    nota: 4.9,
    vendas: "+2 mil vendidos",
    linkShopee: "https://s.shopee.com.br/70MVC6L2PB",
    detalhes: {
      tamanhoLabel: "Pack família",
      tamanho: "Caixa econômica com 6 barras Dove Original de 90g cada.",
      materialLabel: "1/4 de Creme Hidratante",
      material: "Agentes de limpeza suaves com pH neutro que não removem a proteção natural da pele.",
      beneficio: "Indicado até por dermatologistas para banho corporal e limpeza suave no dia a dia."
    }
  },
  {
    id: "nivea-sabonete-liquido-intimo-suave-250ml",
    nome: "Sabonete Líquido Íntimo NIVEA Suave com Ácido Lático e Extrato de Camomila 250ml",
    categoria: "Corpo & Banho",
    subcategoria: "Higiene Íntima",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-820l8-mt59i1yu5cef16.webp"
    ],
    precoAtual: 15.82,
    desconto: 43,
    nota: 4.9,
    vendas: "+7 mil vendidos",
    linkShopee: "https://s.shopee.com.br/9V3qAgxq9S",
    detalhes: {
      tamanhoLabel: "Volume",
      tamanho: "Frasco de 250ml ginecologicamente e dermatologicamente testado.",
      materialLabel: "Equilíbrio do pH",
      material: "Com Ácido Lático natural e Camomila calmante, livre de corantes e propriedades alcalinas.",
      beneficio: "Sensação diária de frescor, conforto, proteção e bem-estar."
    }
  },
  {
    id: "kit-3-desodorantes-herbissimo-clinical-twist-rosa-45g",
    nome: "Kit 3 Desodorantes Creme Twist Antitranspirante Herbíssimo Clinical 96h 45g",
    categoria: "Corpo & Banho",
    subcategoria: "Proteção Clinical 96h",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-7r98o-lz6lnaw6k75t83.webp"
    ],
    precoAtual: 19.90,
    desconto: 41,
    nota: 4.9,
    vendas: "+7 mil vendidos",
    linkShopee: "https://s.shopee.com.br/3Vmd1hkgUr",
    detalhes: {
      tamanhoLabel: "Combo 3 unidades",
      tamanho: "3 embalagens aplicadoras Twist de 45g (gira e aplica direto sem sujar as mãos).",
      materialLabel: "Fórmula Clinical",
      material: "Máxima proteção antitranspirante por até 96h com glicerina hidratante.",
      beneficio: "Alta performance contra suor intenso saindo a apenas R$ 6,63 cada unidade."
    }
  },
  {
    id: "nivea-creme-hidratante-lata-azul-original-145g",
    nome: "NIVEA Creme Hidratante Multiuso Tradicional Lata Azul Original 145g",
    categoria: "Corpo & Banho",
    subcategoria: "Clássico Multiuso",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-81z1k-meeb6o4j241s19.webp"
    ],
    precoAtual: 31.89,
    desconto: 40,
    nota: 4.9,
    vendas: "+7 mil vendidos",
    linkShopee: "https://s.shopee.com.br/8AYSaCvKx6",
    detalhes: {
      tamanhoLabel: "Lata grande",
      tamanho: "Lata icônica de 145g — o curinga mundial de hidratação intensiva.",
      materialLabel: "Eucerit + Glicerina + Pantenol",
      material: "Fórmula ultra-hidratante sem conservantes para rosto, mãos, pés, cotovelos e tatuagens.",
      beneficio: "Cria barreira protetora poderosa contra ressecamento extremo, frio e atrito."
    }
  },
  {
    id: "nivea-desodorante-rollon-black-white-invisible-50ml",
    nome: "Desodorante Roll-On NIVEA Black & White Invisible Clear Antimanchas 48h 50ml",
    categoria: "Corpo & Banho",
    subcategoria: "Antimanchas 48h",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-820ly-mvvvvipcc1s364.webp"
    ],
    precoAtual: 8.90,
    desconto: 36,
    nota: 4.9,
    vendas: "+600 vendidos",
    linkShopee: "https://s.shopee.com.br/115I36ybM6",
    detalhes: {
      tamanhoLabel: "Volume",
      tamanho: "Frasco roll-on compacto de 50ml sem álcool etílico.",
      materialLabel: "Proteção 5x",
      material: "Evita manchas brancas em roupas pretas e manchas amarelas em roupas brancas.",
      beneficio: "Axilas cuidadas e roupas impecáveis por 48 horas com preço abaixo de R$ 9."
    }
  },
  {
    id: "kit-viagem-11-pecas-frascos-silicone-cosmeticos-estojo",
    nome: "Kit Viagem 11 Peças Frascos Porta Shampoo, Creme e Perfume com Nécessaire",
    categoria: "Acessórios",
    subcategoria: "Viagem & Academia",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-820m9-mv787oplg7pda0.webp"
    ],
    precoAtual: 17.99,
    desconto: 82,
    nota: 4.9,
    vendas: "+2 mil vendidos",
    linkShopee: "https://s.shopee.com.br/2Vu5ppg5Uj",
    detalhes: {
      tamanhoLabel: "11 peças inclusas",
      tamanho: "Frascos pump, spray, flip-top, potinhos para cremes, funil, espátula e estojo.",
      materialLabel: "Padrão bagagem de mão",
      material: "Tamanhos aprovados para avião com vedação antivazamento.",
      beneficio: "Leve seus shampoos e dermocosméticos favoritos sem carregar peso na mala."
    }
  },
  {
    id: "cilios-volume-formato-yy-olhos-raposa-fadvan",
    nome: "Extensão de Cílios Fio YY Volume Brasileiro Efeito Fox Eyes — Fadvan Original",
    categoria: "Acessórios",
    subcategoria: "Lash & Cílios",
    imagens: [
      "https://down-bs-br.img.susercontent.com/cn-11134207-820l4-mwi6dhhwatj801.webp"
    ],
    precoAtual: 14.99,
    desconto: 68,
    nota: 4.9,
    vendas: "+10 mil vendidos",
    linkShopee: "https://s.shopee.com.br/3LTCokskKG",
    detalhes: {
      tamanhoLabel: "Estojo completo",
      tamanho: "Bandeja com fileiras de fios tecnológicos em Y de fácil remoção.",
      materialLabel: "Faux Mink ultraleve",
      material: "Fibra PBT acetinada super leve e macia com curvatura duradoura.",
      beneficio: "Entrega o famoso efeito Volume Brasileiro cruzado com agilidade e leveza."
    }
  },
  {
    id: "organizador-maquiagem-acrilico-grande-giratorio-360",
    nome: "Organizador Giratório 360° de Acrílico Grande para Maquiagem, Perfumes e Skincare",
    categoria: "Acessórios",
    subcategoria: "Bancada & Penteadeira",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-820lw-mw8rbu1lvny8f4.webp"
    ],
    precoAtual: 34.96,
    desconto: 65,
    nota: 4.9,
    vendas: "+3 mil vendidos",
    linkShopee: "https://s.shopee.com.br/7pvcBjkEw9",
    detalhes: {
      tamanhoLabel: "Giro suave 360°",
      tamanho: "Torre vertical com prateleiras ajustáveis à altura dos seus frascos e perfumes.",
      materialLabel: "Acrílico cristal lapidado",
      material: "Resistente, lavável e com bandeja superior divisória para batons e pincéis.",
      beneficio: "Organiza dezenas de cosméticos ocupando mínimo espaço na bancada."
    }
  },
  {
    id: "extensao-cilios-5d-w-volume-egipcio-fadvan",
    nome: "Extensão de Cílios 5D W Volume Egípcio Faux Mink Macio — Fadvan Profissional",
    categoria: "Acessórios",
    subcategoria: "Volume Egípcio",
    imagens: [
      "https://down-bs-br.img.susercontent.com/cn-11134207-820l4-mwi6bx6xsx71f2.webp"
    ],
    precoAtual: 22.25,
    desconto: 62,
    nota: 4.9,
    vendas: "+20 mil vendidos",
    linkShopee: "https://s.shopee.com.br/907ZZAONGF",
    detalhes: {
      tamanhoLabel: "Fios 5D pré-montados",
      tamanho: "Fans 5D prontos em formato W com base fina que acopla perfeitamente.",
      materialLabel: "Acabamento natural matte",
      material: "Espessura 0.07 ultraleve sem aspecto plástico.",
      beneficio: "Olhar preenchido e volumoso com aplicação rápida e excelente retenção."
    }
  },
  {
    id: "cilios-posticos-tufinhos-sem-no-autolash-mix",
    nome: "Estojo Cílios Postiços em Tufinhos Sem Nó Mix 9mm a 14mm Efeito Extensão em Casa",
    categoria: "Acessórios",
    subcategoria: "Tufinhos DIY",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-820ma-mm0zoiak42yse5.webp"
    ],
    precoAtual: 18.98,
    desconto: 53,
    nota: 4.9,
    vendas: "+5 mil vendidos",
    linkShopee: "https://s.shopee.com.br/1Li8R595gO",
    detalhes: {
      tamanhoLabel: "Mix de tamanhos",
      tamanho: "Tufos sem nó de 9mm a 14mm para montar do canto interno ao gatinho alongado.",
      materialLabel: "Base invisível",
      material: "Haste fininha confortável que não pesa na pálpebra nem aparece.",
      beneficio: "Visual de extensão de salão feita por você mesma em 5 minutos."
    }
  },
  {
    id: "escova-massageadora-capilar-silicone-banho",
    nome: "Escova Massageadora Capilar de Silicone para Lavar o Couro Cabeludo e Crescimento",
    categoria: "Acessórios",
    subcategoria: "Terapia Capilar",
    imagens: [
      "https://down-bs-br.img.susercontent.com/sg-11134201-7ra3v-mbcutarzjfc298.webp"
    ],
    precoAtual: 10.00,
    desconto: 51,
    nota: 4.9,
    vendas: "+2 mil vendidos",
    linkShopee: "https://s.shopee.com.br/5Aur0TcoMc",
    detalhes: {
      tamanhoLabel: "Pega anatômica",
      tamanho: "Encaixa entre os dedos sem escorregar durante a aplicação do shampoo.",
      materialLabel: "Cerdas macias de silicone",
      material: "Higiênica, à prova d'água e gentil — evita arranhar o couro cabeludo com as unhas.",
      beneficio: "Estimula a circulação na raiz, potencializa a limpeza e relaxa no banho."
    }
  },
  {
    id: "depilador-eletrico-facial-2-em-1-usb-sobrancelha-buco",
    nome: "Aparador e Depilador Facial Elétrico 2 em 1 Recarregável USB Sobrancelha e Buço",
    categoria: "Acessórios",
    subcategoria: "Depilação Indolor",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134201-820lk-mqy3req2srgn0c.webp"
    ],
    precoAtual: 20.59,
    desconto: 31,
    nota: 4.9,
    vendas: "+1 mil vendidos",
    linkShopee: "https://s.shopee.com.br/6VQEalsxev",
    detalhes: {
      tamanhoLabel: "2 cabeças trocáveis",
      tamanho: "1 ponteira fina de precisão para sobrancelhas + 1 ponteira circular para buço e rosto.",
      materialLabel: "Recarregável USB + Luz LED",
      material: "Design discreto formato batom com lâmina hipoalergênica protegida que não corta a pele.",
      beneficio: "Remove pelinhos sem dor, sem vermelhidão e sem precisar de cera ou linha."
    }
  }
];
