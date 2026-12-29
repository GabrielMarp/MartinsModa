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
  storageKey: "martins_demo_v1"
};

// Gerador de imagem SVG minimalista para a demo funcionar 100% offline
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
    descricao: "Tecido liso com elastano, corte slim reto e acabamento anti-pilling que segura menos fiapos.",
    imagem: makeMockImage("#f4f4f5", "#09090b", "SARJA CHINO"),
    estoque: { P: 1, M: 3, G: 2, GG: 0 }
  }
];

const SEED_SUPPLIERS = ["Fornecedor Alpha", "Fornecedor Beta"];

// HELPERS COMPARTILHADOS
function loadState() {
  const saved = localStorage.getItem(CONFIG_LOJA.storageKey);
  if (saved) {
    try { return JSON.parse(saved); } catch (e) {}
  }
  return {
    products: JSON.parse(JSON.stringify(SEED_PRODUCTS)),
    suppliers: [...SEED_SUPPLIERS]
  };
}

function saveState(data) {
  localStorage.setItem(CONFIG_LOJA.storageKey, JSON.stringify(data));
}

function formatBRL(val) {
  return Number(val).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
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
