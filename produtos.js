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
  }
];
