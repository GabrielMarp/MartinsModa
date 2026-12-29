// =========================================================================
// CONFIGURAÇÃO WHITE-LABEL DA LOJA (EDITE APENAS AQUI PARA NOVOS CLIENTES)
// =========================================================================
const CONFIG_LOJA = {
  nome: "Martins Moda Casual",
  subtitulo: "Essenciais masculinos • Envio rápido",
  siglaLogo: "MM",
  logoUrl: "logo.webp", // Deixe vazio ("") para usar as iniciais acima
  corPrimaria: "#18181b", // zinc-900
  whatsapp: "5592999999999", // DDI + DDD + Número (somente dígitos)
  pinAdmin: "1234",
  tamanhosDisponiveis: ["P", "M", "G", "GG"],
  categorias: ["Tradicional", "Oversized", "Polo", "Calça"],
  storageKey: "martins_demo_v2"
};

function makeMockImage(bg, accent, label) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="750" viewBox="0 0 600 750">
    <rect width="600" height="750" fill="${bg}"/>
    <path d="M210 190 L260 170 Q300 210 340 170 L390 190 L470 260 L420 330 L385 295 L385 560 L215 560 L215 295 L180 330 L130 260 Z" fill="${accent}" opacity="0.92"/>
    <text x="300" y="655" font-family="Inter, sans-serif" font-size="22" font-weight="600" fill="${accent}" text-anchor="middle" opacity="0.65">${label}</text>
  </svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

const SEED_PRODUCTS = [
  {
    id: "p1",
    nome: "Camiseta Básica Algodão Pima Preta",
    categoria: "Tradicional",
    fornecedor: "Fornecedor Alpha",
    preco: 89.90,
    precoPix: 84.90,
    custo: 42.00,
    visivel: true,
    descricao: "Toque macio, gola reforçada e caimento alinhado que não perde a forma após a lavagem.",
    imagem: makeMockImage("#e4e4e7", "#18181b", "PIMA PRETA"),
    estoque: { P: 3, M: 5, G: 1, GG: 0 }
  },
  {
    id: "p2",
    nome: "Camiseta Oversized Off-White",
    categoria: "Oversized",
    fornecedor: "Fornecedor Alpha",
    preco: 109.90,
    precoPix: 99.90,
    custo: 54.00,
    visivel: true,
    descricao: "Malha pesada de alta gramatura com ombros deslocados e visual urbano limpo.",
    imagem: makeMockImage("#d6d3d1", "#fafaf9", "OVERSIZED OFF-WHITE"),
    estoque: { P: 1, M: 4, G: 2, GG: 2 }
  },
  {
    id: "p3",
    nome: "Polo Piquet Minimalista Verde Militar",
    categoria: "Polo",
    fornecedor: "Fornecedor Beta",
    preco: 129.90,
    precoPix: 119.90,
    custo: 62.00,
    visivel: true,
    descricao: "Estrutura respirável, botões discretos no mesmo tom e acabamento impecável para o dia a dia.",
    imagem: makeMockImage("#e5e7eb", "#3f4f3c", "POLO VERDE"),
    estoque: { P: 0, M: 2, G: 3, GG: 1 }
  },
  {
    id: "p4",
    nome: "Camiseta Básica Azul Marinho",
    categoria: "Tradicional",
    fornecedor: "Fornecedor Alpha",
    preco: 89.90,
    precoPix: 84.90,
    custo: 42.00,
    visivel: true,
    descricao: "Modelagem clássica versátil, ideal para usar sozinha ou sob jaquetas e camisas abertas.",
    imagem: makeMockImage("#e2e8f0", "#1e3a5f", "BÁSICA MARINHO"),
    estoque: { P: 2, M: 1, G: 4, GG: 2 }
  },
  {
    id: "p5",
    nome: "Camiseta Oversized Grafite",
    categoria: "Oversized",
    fornecedor: "Fornecedor Beta",
    preco: 109.90,
    precoPix: 99.90,
    custo: 54.00,
    visivel: true,
    descricao: "Estonagem sutil e caimento amplo confortável. Gola canelada 2,5 cm.",
    imagem: makeMockImage("#e4e4e7", "#3f3f46", "OVERSIZED GRAFITE"),
    estoque: { P: 2, M: 0, G: 1, GG: 3 }
  },
  {
    id: "p6",
    nome: "Calça Sarja Chino Preta",
    categoria: "Calça",
    fornecedor: "Fornecedor Beta",
    preco: 179.90,
    precoPix: 169.90,
    custo: 88.00,
    visivel: true,
    descricao: "Tecido liso com elastano, corte slim reto e acabamento anti-pilling que segura menos fiapos.",
    imagem: makeMockImage("#f4f4f5", "#09090b", "SARJA CHINO"),
    estoque: { P: 1, M: 3, G: 2, GG: 0 }
  }
];

const SEED_SUPPLIERS = ["Fornecedor Alpha", "Fornecedor Beta"];

const SEED_LIMITES = { P: 10, M: 12, G: 12, GG: 10 };

const SEED_GUIAS = [
  {
    id: "g1",
    fornecedor: "Fornecedor Alpha",
    categoria: "Tradicional",
    medidas: {
      P: { a: "43", b: "70", c: "49" },
      M: { a: "45", b: "72", c: "52" },
      G: { a: "47", b: "75", c: "55" },
      GG: { a: "50", b: "77", c: "58" }
    }
  },
  {
    id: "g2",
    fornecedor: "Fornecedor Alpha",
    categoria: "Oversized",
    medidas: {
      P: { a: "52", b: "74", c: "55" },
      M: { a: "54", b: "76", c: "58" },
      G: { a: "56", b: "79", c: "61" },
      GG: { a: "59", b: "81", c: "64" }
    }
  },
  {
    id: "g3",
    fornecedor: "Fornecedor Beta",
    categoria: "Polo",
    medidas: {
      P: { a: "44", b: "70", c: "50" },
      M: { a: "46", b: "72", c: "53" },
      G: { a: "48", b: "74", c: "56" },
      GG: { a: "51", b: "76", c: "59" }
    }
  }
];

function getSeedMovements() {
  const now = Date.now();
  const h = 3600 * 1000;
  return [
    {
      id: "m1",
      tipo: "venda",
      produtoNome: "Camiseta Básica Algodão Pima Preta",
      tamanho: "M",
      quantidade: 2,
      valorUnitario: 84.90,
      custoUnitario: 42.00,
      pagamento: "Pix",
      cliente: "Lucas Andrade",
      data: new Date(now - 2 * h).toISOString()
    },
    {
      id: "m2",
      tipo: "venda",
      produtoNome: "Polo Piquet Minimalista Verde Militar",
      tamanho: "G",
      quantidade: 1,
      valorUnitario: 129.90,
      custoUnitario: 62.00,
      pagamento: "Cartão",
      cliente: "Rafael Costa",
      data: new Date(now - 18 * h).toISOString()
    },
    {
      id: "m3",
      tipo: "venda",
      produtoNome: "Calça Sarja Chino Preta",
      tamanho: "G",
      quantidade: 1,
      valorUnitario: 169.90,
      custoUnitario: 88.00,
      pagamento: "Pix",
      cliente: "",
      data: new Date(now - 42 * h).toISOString()
    }
  ];
}

// HELPERS COMPARTILHADOS
function loadState() {
  const saved = localStorage.getItem(CONFIG_LOJA.storageKey);
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (!parsed.movimentacoes) parsed.movimentacoes = getSeedMovements();
      if (!parsed.limites) parsed.limites = { ...SEED_LIMITES };
      if (!parsed.guias) parsed.guias = JSON.parse(JSON.stringify(SEED_GUIAS));
      return parsed;
    } catch (e) {}
  }
  return {
    products: JSON.parse(JSON.stringify(SEED_PRODUCTS)),
    suppliers: [...SEED_SUPPLIERS],
    movimentacoes: getSeedMovements(),
    limites: { ...SEED_LIMITES },
    guias: JSON.parse(JSON.stringify(SEED_GUIAS))
  };
}

function saveState(data) {
  localStorage.setItem(CONFIG_LOJA.storageKey, JSON.stringify(data));
}

function getPixPrice(product) {
  const pix = parseFloat(product?.precoPix);
  const card = parseFloat(product?.preco) || 0;
  return (pix > 0 && pix < card) ? pix : card;
}

function hasPixDiscount(product) {
  return getPixPrice(product) < (parseFloat(product?.preco) || 0);
}

function getSizeGuideForProduct(state, product) {
  const guias = state.guias || [];
  if (product) {
    const exact = guias.find(g => g.fornecedor === product.fornecedor && g.categoria === product.categoria);
    if (exact) return exact;
    const byCat = guias.find(g => g.categoria === product.categoria);
    if (byCat) return byCat;
  }
  return guias[0] || SEED_GUIAS[0];
}

function formatBRL(val) {
  return Number(val || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => el.classList.add("hidden"), 2500);
}

function renderBrandLogoFallback(logoEl) {
  logoEl.innerHTML = "";
  logoEl.textContent = CONFIG_LOJA.siglaLogo;
  logoEl.style.backgroundColor = CONFIG_LOJA.corPrimaria;
  logoEl.classList.add("shadow-sm", "text-white");
}

function applyBrandLogo(elementId) {
  const logoEl = document.getElementById(elementId);
  if (!logoEl) return;
  if (CONFIG_LOJA.logoUrl) {
    logoEl.style.backgroundColor = "transparent";
    logoEl.classList.remove("shadow-sm", "text-white");
    logoEl.innerHTML = `<img src="${CONFIG_LOJA.logoUrl}" alt="${CONFIG_LOJA.nome}" class="w-full h-full object-contain" onerror="renderBrandLogoFallback(this.parentElement)" />`;
  } else {
    renderBrandLogoFallback(logoEl);
  }
}
