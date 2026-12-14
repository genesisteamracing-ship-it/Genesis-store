/* =========================================================
   GÊNESIS STORE — CATÁLOGO, PÁGINA DO PRODUTO & CARRINHO
   ========================================================= */

const WHATSAPP_NUMBER = "5583999002723";

/**
 * Catálogo oficial de produtos com especificações detalhadas
 */
const PRODUCTS_DATA = [
  {
    id: "camisa-genesis-oficial",
    name: "Camisa Polo Gênesis Racing 2026",
    category: "camisa",
    priceCurrent: 84.99,
    priceBySize: { P: 84.99, M: 84.99, G: 89.99, GG: 89.99 },
    image: "genesis-assets/camisa-polo-frente-recortada.webp",
    images: [
      { src: "genesis-assets/camisa-polo-frente-recortada.webp", alt: "Camisa polo Gênesis Racing vista de frente, imagem gerada por inteligência artificial." },
      { src: "genesis-assets/camisa-polo-costas-recortada.webp", alt: "Camisa polo Gênesis Racing vista de costas, imagem gerada por inteligência artificial." },
      { src: "genesis-assets/camisa-polo-detalhe-recortada.webp", alt: "Detalhe da gola e de uma manga da camisa polo, imagem gerada por inteligência artificial." },
      { src: "genesis-assets/camisa-polo-manga-recortada.webp", alt: "Detalhe da manga com marca bordada, imagem gerada por inteligência artificial." }
    ],
    imageAlt: "Camisa polo Gênesis Racing vista de frente, imagem gerada por inteligência artificial.",
    optionLabel: "Tamanho",
    options: ["P", "M", "G", "GG"],
    models: ["Normal", "Baby look"],
    description: "Camisa polo Gênesis Racing 2026. Escolha entre modelagem normal ou baby look e o tamanho. As imagens são ilustrações geradas por inteligência artificial e podem diferir da peça final.",
    features: [
      "Modelagem: normal ou baby look",
      "Tamanhos P e M: R$ 84,99; tamanhos G e GG: R$ 89,99",
      "Nome e texto nas costas podem ser personalizados",
      "Imagens ilustrativas geradas por inteligência artificial",
      "Modelagem e material devem ser confirmados com a equipe"
    ]
  },
  {
    id: "camisa-treino-genesis-racing-2026",
    name: "Camisa Treino Gênesis Racing 2026",
    category: "camisa",
    priceCurrent: 79.99,
    priceBySize: { P: 79.99, M: 79.99, G: 84.99, GG: 84.99 },
    image: "genesis-assets/camisa-treino-frente.webp",
    images: [
      { src: "genesis-assets/camisa-treino-frente.webp", alt: "Camisa de treino Gênesis Racing vista de frente, imagem gerada por inteligência artificial." },
      { src: "genesis-assets/camisa-treino-costas.webp", alt: "Camisa de treino Gênesis Racing vista de costas, imagem gerada por inteligência artificial." },
      { src: "genesis-assets/camisa-treino-detalhe-gola.webp", alt: "Detalhe da gola e do peito da camisa de treino, imagem gerada por inteligência artificial." },
      { src: "genesis-assets/camisa-treino-detalhe-manga.webp", alt: "Detalhe da manga da camisa de treino, imagem gerada por inteligência artificial." }
    ],
    imageAlt: "Camisa de treino Gênesis Racing vista de frente, imagem gerada por inteligência artificial.",
    optionLabel: "Tamanho",
    options: ["P", "M", "G", "GG"],
    models: ["Normal", "Babylook"],
    description: "Camisa de treino Gênesis Racing 2026 com modelagem normal ou babylook. Informe o nome para estampar nas costas, se desejar. As imagens são geradas por inteligência artificial e são ilustrativas.",
    features: [
      "Modelagem: normal ou babylook",
      "Tamanhos P e M: R$ 79,99; tamanhos G e GG: R$ 84,99",
      "Nome nas costas opcional",
      "Imagens ilustrativas geradas por inteligência artificial"
    ]
  },
  {
    id: "chaveiro-genesis-individual",
    name: "Chaveiro Oficial Gênesis Racing",
    category: "chaveiro",
    priceOld: 5.00,
    priceCurrent: 3.50,
    image: "genesis-assets/chaveiros-recortados.webp",
    imageAlt: "Chaveiros Gênesis Racing nas cores azul, amarelo, dourado, roxo e vermelho.",
    optionLabel: "Cor",
    options: ["Azul", "Amarelo", "Dourado", "Roxo", "Vermelho"],
    description: "Escolha uma ou mais cores e quantidades. O carrinho reúne as opções em um único item e aplica as promoções de 3 unidades e da coleção completa.",
    features: [
      "Modelagem e impressão 3D de precisão",
      "Argola e elo reforçados em metal antioxidante",
      "Design Gênesis Racing nas cinco cores da coleção",
      "Uma unidade: R$ 3,50",
      "Combo de 3: R$ 10,00; coleção com uma de cada cor: R$ 15,00"
    ]
  }
];

const KEYCHAIN_PRODUCT_ID = "chaveiro-genesis-individual";
const KEYCHAIN_COLORS = {
  Azul: "#1764d8",
  Amarelo: "#ffcf28",
  Dourado: "#d8a52b",
  Roxo: "#7438bd",
  Vermelho: "#d73b3b"
};

function getVariantValues(product) {
  const sizes = Array.isArray(product.options) ? product.options : [];
  return product.models?.length ? product.models.flatMap(model => sizes.map(size => `${model}|${size}`)) : sizes;
}

function formatProductVariant(product, variant) {
  if (product.models?.length && variant.includes("|")) {
    const [model, size] = variant.split("|");
    return `${model} · ${size}`;
  }
  return variant;
}

function getProductPrice(product, variant) {
  const size = typeof variant === "string" && variant.includes("|") ? variant.split("|").at(-1) : variant;
  return product.priceBySize?.[size] ?? product.priceCurrent;
}

function formatCurrency(value) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function escapeHTML(value) {
  return String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll(String.fromCharCode(34), "&quot;").replaceAll(String.fromCharCode(39), "&#39;");
}

function sanitizeCustomName(value) {
  return typeof value === "string" ? value.replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, 24) : "";
}

function renderProductOptions(product, prefix) {
  const modelSelect = product.models?.length ? `
    <div class="product-option-field">
      <label for="${prefix}ModelSelect">Modelagem</label>
      <select id="${prefix}ModelSelect" aria-label="Escolha a modelagem da camisa">
        ${product.models.map(model => `<option value="${model}">${model}</option>`).join("")}
      </select>
    </div>` : "";
  const sizeSelect = product.options?.length ? `
    <div class="product-option-field">
      <label for="${prefix}VariantSelect">${product.optionLabel}</label>
      <select id="${prefix}VariantSelect" aria-label="Escolha ${product.optionLabel.toLowerCase()}">
        ${product.options.map(option => `<option value="${option}">${option}</option>`).join("")}
      </select>
    </div>` : "";
  const customNameField = product.models?.length ? `
    <div class="product-option-field product-option-field--custom-name">
      <label for="${prefix}${product.id}CustomName">Nome para estampar (opcional)</label>
      <input id="${prefix}${product.id}CustomName" type="text" maxlength="24" autocomplete="off" placeholder="Digite o nome" aria-label="Nome para estampar nas costas, opcional">
    </div>` : "";
  return `<div class="product-options-group">${modelSelect}${sizeSelect}${customNameField}</div>`;
}

function renderGalleryThumbnails(product) {
  if (!Array.isArray(product.images) || product.images.length < 2) return "";
  return `<div class="product-gallery-thumbs" role="group" aria-label="Mais fotos da camisa">
    ${product.images.map((image, index) => `
      <button class="product-gallery-thumb${index === 0 ? " is-current" : ""}" type="button" data-gallery-index="${index}" aria-label="Ver foto ${index + 1}" aria-pressed="${index === 0}">
        <img src="${image.src}" alt="" loading="lazy">
      </button>`).join("")}
  </div>`;
}

/** @typedef {{ id: string, name: string, price: number, image: string, variant: string, quantity: number }} CartItem */

// Gerenciador do Carrinho com persistência local e valores sempre derivados do catálogo.
class CartService {
  constructor() {
    this.storageKey = "genesis_cart_items";
    this.items = this.loadItems();
    this.listeners = [];
  }

  /** @returns {CartItem[]} */
  loadItems() {
    try {
      const data = localStorage.getItem(this.storageKey);
      /** @type {unknown} */
      const parsed = data ? JSON.parse(data) : [];
      if (!Array.isArray(parsed)) return [];

      /** @type {CartItem[]} */
      const validItems = [];
      for (const savedItem of parsed) {
        if (!savedItem || typeof savedItem !== "object") continue;
        const stored = /** @type {{id?: unknown, variant?: unknown, quantity?: unknown, customName?: unknown}} */ (savedItem);
        const product = PRODUCTS_DATA.find(entry => entry.id === stored.id);
        const quantity = Number(stored.quantity);
        if (!product || !Number.isInteger(quantity) || quantity < 1) continue;

        const options = getVariantValues(product);
        const requestedVariant = typeof stored.variant === "string" ? stored.variant : "";
        const legacyVariant = product.models?.includes("Normal") && product.options?.includes(requestedVariant)
          ? `Normal|${requestedVariant}`
          : "";
        const variant = options.includes(requestedVariant) ? requestedVariant : (legacyVariant || options[0] || "Padrão");
        validItems.push({
          id: product.id,
          name: product.name,
          price: getProductPrice(product, variant),
          image: product.image,
          variant,
          customName: sanitizeCustomName(stored.customName),
          quantity: Math.min(quantity, 99)
        });
      }
      return validItems;
    } catch {
      return [];
    }
  }

  saveItems() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.items));
    } catch (e) {
      console.error("Erro ao salvar no localStorage", e);
    }
    this.notify();
  }

  subscribe(listener) {
    this.listeners.push(listener);
  }

  notify() {
    this.listeners.forEach(fn => fn(this.items));
  }

  addItem(product, variant = "Padrão", quantity = 1, customName = "") {
    const trustedProduct = PRODUCTS_DATA.find(entry => entry.id === product?.id);
    if (!trustedProduct) return;

    const options = getVariantValues(trustedProduct);
    const safeVariant = options.includes(variant) ? variant : (options[0] || "Padrão");
    const parsedQuantity = Number.parseInt(quantity, 10);
    const qty = Math.max(1, Math.min(99, Number.isFinite(parsedQuantity) ? parsedQuantity : 1));
    const safeCustomName = sanitizeCustomName(customName);
    const existingIndex = this.items.findIndex(
      item => item.id === trustedProduct.id && item.variant === safeVariant && item.customName === safeCustomName
    );

    if (existingIndex > -1) {
      this.items[existingIndex].quantity = Math.min(99, this.items[existingIndex].quantity + qty);
    } else {
      this.items.push({
        id: trustedProduct.id,
        name: trustedProduct.name,
        price: getProductPrice(trustedProduct, safeVariant),
        image: trustedProduct.image,
        variant: safeVariant,
        customName: safeCustomName,
        quantity: qty
      });
    }
    this.saveItems();
  }

  removeItem(index) {
    if (!Number.isInteger(index) || index < 0 || index >= this.items.length) return;
    this.items.splice(index, 1);
    this.saveItems();
  }

  updateQuantity(index, delta) {
    if (!Number.isInteger(index) || !this.items[index]) return;
    const change = Number(delta);
    if (!Number.isInteger(change) || Math.abs(change) !== 1) return;
    const nextQuantity = this.items[index].quantity + change;
    if (nextQuantity <= 0) {
      this.removeItem(index);
    } else {
      this.items[index].quantity = Math.min(99, nextQuantity);
      this.saveItems();
    }
  }

  clear() {
    this.items = [];
    this.saveItems();
  }

  getTotal() {
    const keychainItems = this.items.filter(item => item.id === KEYCHAIN_PRODUCT_ID);
    const otherItemsTotal = this.items.filter(item => item.id !== KEYCHAIN_PRODUCT_ID)
      .reduce((sum, item) => sum + item.price * item.quantity, 0);
    return otherItemsTotal + getKeychainPromotion(keychainItems).total;
  }

  getCount() {
    return this.items.reduce((sum, item) => sum + item.quantity, 0);
  }
}

// Instância global do carrinho
const cart = new CartService();

function getKeychainPromotion(items = cart?.items || []) {
  const counts = Object.fromEntries(Object.keys(KEYCHAIN_COLORS).map(color => [color, 0]));
  for (const item of items) {
    if (item.id === KEYCHAIN_PRODUCT_ID && Object.hasOwn(counts, item.variant)) counts[item.variant] += item.quantity;
  }
  const collections = Math.min(...Object.values(counts));
  const remaining = Object.values(counts).reduce((sum, count) => sum + count, 0) - collections * 5;
  const triples = Math.floor(remaining / 3);
  const singles = remaining % 3;
  const quantity = collections * 5 + remaining;
  const total = collections * 15 + triples * 10 + singles * 3.5;
  return { quantity, collections, triples, singles, total, savings: quantity * 3.5 - total };
}

function renderKeychainColorPicker(context) {
  return `
    <fieldset class="keychain-color-picker" data-keychain-picker="${context}">
      <legend>Escolha cores e quantidades</legend>
      <div class="keychain-color-grid">
        ${Object.entries(KEYCHAIN_COLORS).map(([color, swatch]) => `
          <label class="keychain-color-row">
            <span class="keychain-color-name"><input type="checkbox" data-color-check="${color}" aria-label="Selecionar cor ${color}"><i class="keychain-color-swatch" style="--swatch:${swatch}" aria-hidden="true"></i>${color}</span>
            <span class="keychain-qty-wrap">Qtd. <input type="number" data-color-qty="${color}" min="1" max="99" value="1" disabled aria-label="Quantidade da cor ${color}"></span>
          </label>`).join("")}
      </div>
      <small class="keychain-promo-copy">1 por R$ 3,50 · 3 por R$ 10,00 · uma de cada cor por R$ 15,00</small>
    </fieldset>`;
}

function configureKeychainPickers(root) {
  root.querySelectorAll("[data-keychain-picker]").forEach(picker => {
    picker.querySelectorAll("[data-color-check]").forEach(check => {
      const qty = picker.querySelector(`[data-color-qty="${check.dataset.colorCheck}"]`);
      check.addEventListener("change", () => {
        qty.disabled = !check.checked;
        if (check.checked && (!Number(qty.value) || Number(qty.value) < 1)) qty.value = "1";
      });
    });
  });
}

function addSelectedKeychains(picker) {
  if (!picker) return false;
  const product = PRODUCTS_DATA.find(item => item.id === KEYCHAIN_PRODUCT_ID);
  const selected = [...picker.querySelectorAll("[data-color-check]:checked")];
  if (!selected.length) {
    alert("Selecione ao menos uma cor de chaveiro.");
    picker.querySelector("[data-color-check]")?.focus();
    return false;
  }
  for (const check of selected) {
    const qty = Number(picker.querySelector(`[data-color-qty="${check.dataset.colorCheck}"]`)?.value);
    if (!Number.isInteger(qty) || qty < 1 || qty > 99) {
      alert(`Informe uma quantidade de 1 a 99 para a cor ${check.dataset.colorCheck}.`);
      return false;
    }
    cart.addItem(product, check.dataset.colorCheck, qty);
  }
  document.dispatchEvent(new CustomEvent("genesis:cart-added", { detail: { button: document.activeElement, message: "Chaveiro(s) adicionado(s) ao carrinho." } }));
  openCartDrawer();
  return true;
}

/**
 * Renderização dos produtos na grade do catálogo
 */
function renderProducts(categoryFilter = "all") {
  const container = document.getElementById("productsGrid");
  if (!container) return;

  const filtered = categoryFilter === "all"
    ? PRODUCTS_DATA
    : PRODUCTS_DATA.filter(p => p.category === categoryFilter);

  container.innerHTML = filtered.map(product => `
    <article class="product-card product-card--listing" data-category="${product.category}">
      <a href="produto.html?id=${product.id}" class="product-img-wrap" aria-label="Ver detalhes de ${product.name}">
        <span class="product-category-tag">${product.category === "camisa" ? "Camisa" : "Chaveiro"}</span>
        <img src="${product.image}" alt="${product.imageAlt || product.name}" loading="lazy">
        ${product.category === "camisa" ? '<span class="product-image-ai-note">Imagem gerada por IA · ilustrativa</span>' : ""}
      </a>
      <button class="favorite-toggle" type="button" aria-label="Adicionar aos favoritos" aria-pressed="false" title="Curtir produto"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg></button>
      <div class="product-info">
        <h3 class="product-title">
          <a href="produto.html?id=${product.id}" style="color: inherit; text-decoration: none;">${product.name}</a>
        </h3>
        <div class="product-prices">
          ${product.priceOld > product.priceCurrent ? `<span class="price-old">R$ ${product.priceOld.toFixed(2).replace(".", ",")}</span>` : ""}
          <span class="price-current product-current-price">${product.priceBySize ? `A partir de ${formatCurrency(Math.min(...Object.values(product.priceBySize)))}` : formatCurrency(product.priceCurrent)}</span>
        </div>
        ${product.id === KEYCHAIN_PRODUCT_ID ? renderKeychainColorPicker("card") : renderProductOptions(product, "card")}
        <div class="product-card-actions">
          <a href="produto.html?id=${product.id}" class="btn-details">Saiba mais</a>
          <button class="btn-buy" type="button" onclick="handleAddToCart('${product.id}', event)">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/>
              <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>
            </svg>
            Adicionar
          </button>
        </div>
      </div>
    </article>
  `).join("");
  configureKeychainPickers(container);
}

// Adição de produto a partir da grade
window.handleAddToCart = function(productId, event) {
  const product = PRODUCTS_DATA.find(p => p.id === productId);
  if (!product) return;

  if (product.id === KEYCHAIN_PRODUCT_ID) {
    addSelectedKeychains(document.querySelector('[data-keychain-picker="card"]'));
    return;
  }

  const productCard = event?.currentTarget instanceof HTMLElement ? event.currentTarget.closest(".product-card") : null;
  const sizeSelect = productCard?.querySelector("#cardVariantSelect");
  const modelSelect = productCard?.querySelector("#cardModelSelect");
  const variant = modelSelect && sizeSelect ? `${modelSelect.value}|${sizeSelect.value}` : (sizeSelect?.value || "Padrão");

  const customName = productCard?.querySelector(".product-option-field--custom-name input")?.value || "";
  cart.addItem(product, variant, 1, customName);
  const actionButton = event?.currentTarget instanceof HTMLElement ? event.currentTarget : null;
  document.dispatchEvent(new CustomEvent("genesis:cart-added", { detail: { button: actionButton, message: `${product.name} adicionado ao carrinho.` } }));
  openCartDrawer();
};

/**
 * Renderização da Página Própria do Produto (produto.html)
 */
function renderProductDetailPage() {
  const container = document.getElementById("productDetailLayout");
  if (!container) return;

  // Obtém o ID do produto da URL
  const params = new URLSearchParams(window.location.search);
  const productId = params.get("id");
  const product = PRODUCTS_DATA.find(p => p.id === productId) || PRODUCTS_DATA[0];

  // Atualiza título da aba e breadcrumb
  document.title = `${product.name} | Gênesis Store`;
  const breadcrumbProduct = document.getElementById("breadcrumbProductName");
  if (breadcrumbProduct) breadcrumbProduct.textContent = product.name;

  const discount = (product.priceOld - product.priceCurrent).toFixed(2).replace(".", ",");

  container.innerHTML = `
    <!-- COLUNA 1: IMAGEM E SELO OFICIAL -->
    <div class="product-detail-gallery">
      <div class="product-detail-img-main">
        <span class="product-detail-badge">${product.category === "camisa" ? "Camisa" : "Chaveiro"}</span>
        <img id="mainProductImg" src="${product.image}" alt="${product.imageAlt || product.name}">
      </div>
      ${renderGalleryThumbnails(product)}
      ${product.category === "camisa" ? '<p class="product-ai-disclaimer">Imagens geradas por inteligência artificial. São ilustrativas e podem diferir da peça final.</p>' : ""}
      <div class="product-seal">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        </svg>
        <span>Produto Oficial Gênesis Racing · Confecção e Apoio Direto à Equipe</span>
      </div>
    </div>

    <!-- COLUNA 2: DADOS, SELETORES E COMPRA -->
    <div class="product-detail-info">
      <span class="product-detail-category">Gênesis Racing / ${product.category}</span>
      <h1 class="product-detail-title">${product.name}</h1>
      
      <div class="product-detail-prices">
        ${product.priceOld > product.priceCurrent ? `<span class="product-detail-price-old">R$ ${product.priceOld.toFixed(2).replace(".", ",")}</span>` : ""}
        <span class="product-detail-price-current" id="detailCurrentPrice">${formatCurrency(getProductPrice(product, product.options?.[0] || "Padrão"))}</span>
        ${product.priceOld > product.priceCurrent ? `<span class="product-detail-discount-tag">Economize R$ ${discount}</span>` : ""}
      </div>

      <p class="product-detail-desc">${product.description}</p>

      ${product.id === KEYCHAIN_PRODUCT_ID ? renderKeychainColorPicker("detail") : renderProductOptions(product, "detail")}

      ${product.id !== KEYCHAIN_PRODUCT_ID ? `<div class="product-detail-quantity-wrap">
        <span>Quantidade:</span>
        <div class="detail-qty-control">
          <button class="detail-qty-btn" id="btnQtyMinus" type="button">-</button>
          <input class="detail-qty-input" id="detailQtyInput" type="number" min="1" max="99" value="1" readonly aria-label="Quantidade do produto">
          <button class="detail-qty-btn" id="btnQtyPlus" type="button">+</button>
        </div>
      </div>` : ""}

      <div class="product-detail-actions">
        <button class="btn-add-cart-large" id="btnAddCartDetail" type="button">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
            <circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/>
            <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>
          </svg>
          Adicionar ao Carrinho
        </button>
        ${product.id !== KEYCHAIN_PRODUCT_ID ? `<button class="btn-whatsapp-direct" id="btnBuyWhatsappDirect" type="button">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20.5 3.5A11.8 11.8 0 0 0 12.1 0C5.6 0 .3 5.3.3 11.8c0 2.1.6 4.1 1.6 5.9L0 24l6.5-1.7a11.8 11.8 0 0 0 5.6 1.4h.1c6.5 0 11.8-5.3 11.8-11.8 0-3.2-1.2-6.1-3.5-8.4ZM12.2 21.7a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.8 1 1-3.7-.2-.4a9.8 9.8 0 1 1 8.4 4.7Zm5.4-7.3c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.6c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.6-.1-.2-.7-1.7-1-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.6s1.1 3 1.2 3.2c.2.2 2.2 3.4 5.3 4.7.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2.1-1.4.3-.7.3-1.3.2-1.4-.1-.1-.3-.2-.6-.4Z"/>
          </svg>
          Pedir orçamento no WhatsApp
        </button>` : ""}
      </div>

      <!-- ACORDEÃO INFORMATIVO -->
      <div class="product-info-accordion">
        <div class="accordion-item open">
          <button class="accordion-title" type="button">
            <span>Destaques & Especificações</span>
            <span>+</span>
          </button>
          <div class="accordion-content">
            <ul style="padding-left: 20px; margin: 6px 0;">
              ${product.features.map(f => `<li style="margin-bottom: 6px;">${f}</li>`).join("")}
            </ul>
          </div>
        </div>

        <div class="accordion-item">
          <button class="accordion-title" type="button">
            <span>Como Funciona o Envio e Pagamento</span>
            <span>+</span>
          </button>
          <div class="accordion-content">
            <p>O catálogo recebe solicitações de orçamento. A equipe confirma disponibilidade, valor final, forma de pagamento e entrega antes de concluir o pedido.</p>
          </div>
        </div>
      </div>
    </div>
  `;
  configureKeychainPickers(container);

  const galleryImage = container.querySelector("#mainProductImg");
  container.querySelectorAll(".product-gallery-thumb").forEach(button => {
    button.addEventListener("click", () => {
      const image = product.images?.[Number(button.dataset.galleryIndex)];
      if (!image || !galleryImage) return;
      galleryImage.classList.add("is-swapping");
      window.setTimeout(() => galleryImage.classList.remove("is-swapping"), 220);
      galleryImage.src = image.src;
      galleryImage.alt = image.alt;
      container.querySelectorAll(".product-gallery-thumb").forEach(thumb => {
        const current = thumb === button;
        thumb.classList.toggle("is-current", current);
        thumb.setAttribute("aria-pressed", String(current));
      });
    });
  });

  // Ações de Quantidade
  const qtyInput = document.getElementById("detailQtyInput");
  document.getElementById("btnQtyMinus")?.addEventListener("click", () => {
    let val = parseInt(qtyInput.value, 10) || 1;
    if (val > 1) qtyInput.value = val - 1;
  });
  document.getElementById("btnQtyPlus")?.addEventListener("click", () => {
    let val = parseInt(qtyInput.value, 10) || 1;
    qtyInput.value = Math.min(99, val + 1);
  });

  const detailSizeSelect = document.getElementById("detailVariantSelect");
  detailSizeSelect?.addEventListener("change", () => {
    const price = document.getElementById("detailCurrentPrice");
    if (price) price.textContent = formatCurrency(getProductPrice(product, detailSizeSelect.value));
  });

  // Ação Adicionar ao Carrinho
  document.getElementById("btnAddCartDetail")?.addEventListener("click", () => {
    if (product.id === KEYCHAIN_PRODUCT_ID) {
      addSelectedKeychains(container.querySelector('[data-keychain-picker="detail"]'));
      return;
    }
    const variantSelect = document.getElementById("detailVariantSelect");
    const modelSelect = document.getElementById("detailModelSelect");
    const variant = modelSelect && variantSelect ? `${modelSelect.value}|${variantSelect.value}` : (variantSelect?.value || "Padrão");
    const customName = container.querySelector("#detailCustomName")?.value || "";
    const qty = parseInt(qtyInput.value, 10) || 1;
    cart.addItem(product, variant, qty, customName);
    document.dispatchEvent(new CustomEvent("genesis:cart-added", { detail: { button: document.getElementById("btnAddCartDetail"), message: `${product.name} adicionado ao carrinho.` } }));
    openCartDrawer();
  });

  // Ação WhatsApp Direto
  document.getElementById("btnBuyWhatsappDirect")?.addEventListener("click", () => {
    const variantSelect = document.getElementById("detailVariantSelect");
    const modelSelect = document.getElementById("detailModelSelect");
    const variant = modelSelect && variantSelect ? `${modelSelect.value}|${variantSelect.value}` : (variantSelect?.value || "Padrão");
    const customName = container.querySelector("#detailCustomName")?.value || "";
    const qty = parseInt(qtyInput.value, 10) || 1;
    const subtotal = formatCurrency(getProductPrice(product, variant) * qty);

    const msg = [
      `Olá Gênesis Racing! Gostaria de pedir um orçamento para o seguinte produto:`,
      ``,
      `*${product.name}*`,
      `- Opção: ${formatProductVariant(product, variant)}`,
      ...(sanitizeCustomName(customName) ? [`- Nome na camisa: ${sanitizeCustomName(customName)}`] : []),
      `- Quantidade: ${qty}`,
      `- Valor Estimado: ${subtotal}`,
      ``,
      `Poderiam confirmar a disponibilidade, o valor final e as opções de pagamento e entrega?`
    ].join("\n");

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  });

  // Evento dos Acordeões
  document.querySelectorAll(".accordion-title").forEach(btn => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".accordion-item");
      item?.classList.toggle("open");
    });
  });

  // Renderiza Produtos Relacionados (outros produtos)
  const relatedContainer = document.getElementById("relatedProductsGrid");
  if (relatedContainer) {
    const related = PRODUCTS_DATA.filter(p => p.id !== product.id).slice(0, 3);
    relatedContainer.innerHTML = related.map(p => `
      <article class="product-card product-card--listing" data-category="${p.category}">
        <a href="produto.html?id=${p.id}" class="product-img-wrap">
          <span class="product-category-tag">${p.category === "camisa" ? "Camisa" : "Chaveiro"}</span>
          <img src="${p.image}" alt="${p.imageAlt || p.name}" loading="lazy">
          ${p.category === "camisa" ? '<span class="product-image-ai-note">Imagem gerada por IA · ilustrativa</span>' : ""}
        </a>
        <button class="favorite-toggle" type="button" aria-label="Adicionar aos favoritos" aria-pressed="false" title="Curtir produto"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg></button>
        <div class="product-info">
          <h3 class="product-title">
            <a href="produto.html?id=${p.id}" style="color: inherit; text-decoration: none;">${p.name}</a>
          </h3>
          <div class="product-prices">
            ${p.priceOld > p.priceCurrent ? `<span class="price-old">R$ ${p.priceOld.toFixed(2).replace(".", ",")}</span>` : ""}
            <span class="price-current">${p.priceBySize ? `A partir de ${formatCurrency(Math.min(...Object.values(p.priceBySize)))}` : formatCurrency(p.priceCurrent)}</span>
          </div>
          <a href="produto.html?id=${p.id}" class="btn-buy" style="text-decoration: none;">VER PRODUTO</a>
        </div>
      </article>
    `).join("");
  }
}

/**
 * Drawer do Carrinho
 */
let previousCartFocus = null;

function openCartDrawer() {
  const drawer = document.getElementById("cartDrawer");
  if (!drawer) return;
  previousCartFocus = document.activeElement;
  drawer.inert = false;
  drawer.setAttribute("aria-hidden", "false");
  drawer.classList.add("open");
  document.getElementById("cartOverlay")?.classList.add("open");
  document.getElementById("closeCartBtn")?.focus();
}

function closeCartDrawer() {
  const drawer = document.getElementById("cartDrawer");
  if (drawer) {
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
    drawer.inert = true;
  }
  document.getElementById("cartOverlay")?.classList.remove("open");
  if (previousCartFocus instanceof HTMLElement) previousCartFocus.focus();
}

function updateCartUI() {
  const badge = document.getElementById("cartBadge");
  const count = cart.getCount();
  if (badge) {
    if (Number(badge.dataset.count) !== count) {
      badge.innerHTML = String(count).split("").map((digit, index) => `<span class="count-digit" style="animation-delay:${index * 45}ms">${digit}</span>`).join("");
      badge.dataset.count = String(count);
      badge.classList.remove("is-counting");
      void badge.offsetWidth;
      badge.classList.add("is-counting");
    }
    badge.style.display = count > 0 ? "inline-block" : "none";
    badge.setAttribute("aria-label", `${count} ${count === 1 ? "item" : "itens"} no carrinho`);
  }

  const itemsContainer = document.getElementById("cartItemsList");
  const emptyState = document.getElementById("cartEmptyState");
  const footer = document.getElementById("cartDrawerFooter");
  const totalEl = document.getElementById("cartTotalPrice");

  if (!itemsContainer || !emptyState || !footer || !totalEl) return;

  if (cart.items.length === 0) {
    emptyState.style.display = "block";
    itemsContainer.innerHTML = "";
    footer.style.display = "none";
    return;
  }

  emptyState.style.display = "none";
  footer.style.display = "block";
  totalEl.textContent = cart.getTotal().toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const promoNote = document.getElementById("cartPromotionNote");
  const promotion = getKeychainPromotion();
  if (promoNote) {
    promoNote.hidden = promotion.quantity === 0;
    promoNote.textContent = promotion.quantity
      ? `Promoção aplicada nos chaveiros (3 por R$ 10,00; coleção com uma de cada cor por R$ 15,00). Economia: ${promotion.savings.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}.`
      : "";
  }

  itemsContainer.innerHTML = cart.items.map((item, idx) => `
    <div class="cart-item" data-cart-key="${item.id}|${item.variant}">
      <div class="cart-item-img">
        <img src="${item.image}" alt="${item.name}">
      </div>
      <div class="cart-item-details">
        <h4 class="cart-item-title">${item.name}</h4>
        <div class="cart-item-variant">Opção: <strong>${formatProductVariant(PRODUCTS_DATA.find(product => product.id === item.id) || {}, item.variant)}</strong></div>
        ${item.customName ? `<div class="cart-item-variant">Nome na camisa: <strong>${escapeHTML(item.customName)}</strong></div>` : ""}
        <div class="cart-item-price">R$ ${(item.price * item.quantity).toFixed(2).replace(".", ",")}${item.id === KEYCHAIN_PRODUCT_ID ? " <small>antes da promoção</small>" : ""}</div>
      </div>
      <div class="cart-item-controls">
        <button class="cart-qty-btn" onclick="cart.updateQuantity(${idx}, -1)" aria-label="Diminuir quantidade de ${item.name}">-</button>
        <span class="cart-qty-val">${item.quantity}</span>
        <button class="cart-qty-btn" onclick="cart.updateQuantity(${idx}, 1)" aria-label="Aumentar quantidade de ${item.name}">+</button>
        <button class="cart-remove-btn" type="button" data-remove-cart-index="${idx}" aria-label="Remover ${item.name} do carrinho">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="3 6 5 6 21 6"></polyline>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
          </svg>
        </button>
      </div>
    </div>
  `).join("");
}

/**
 * Envio do Orçamento Completo para o WhatsApp
 */
function handleSendWhatsAppOrder() {
  if (cart.items.length === 0) {
    alert("Adicione ao menos um produto no carrinho antes de enviar.");
    return;
  }

  const nameInput = document.getElementById("cartCustomerName");
  const cityInput = document.getElementById("cartCustomerCity");
  const privacyConsent = document.getElementById("orderPrivacyConsent");

  const name = nameInput?.value.trim() || "";
  const city = cityInput?.value.trim() || "";

  if (!name) {
    alert("Por favor, informe seu nome.");
    nameInput?.classList.add("field-error");
    nameInput?.focus();
    return;
  }

  if (!city) {
    alert("Por favor, informe sua cidade/UF para combinarmos a entrega.");
    cityInput?.classList.add("field-error");
    cityInput?.focus();
    return;
  }

  if (!privacyConsent?.checked) {
    privacyConsent?.classList.add("field-error");
    privacyConsent?.focus();
    privacyConsent?.reportValidity();
    return;
  }

  const itemsListText = cart.items.map((item, index) => {
    const product = PRODUCTS_DATA.find(entry => entry.id === item.id) || {};
    return `${index + 1}. *${item.name}*\n   - Opção: ${formatProductVariant(product, item.variant)}${item.customName ? `\n   - Nome na camisa: ${item.customName}` : ""}\n   - Quantidade: ${item.quantity}\n   - Subtotal sem promoção: R$ ${(item.price * item.quantity).toFixed(2).replace(".", ",")}`;
  }).join("\n\n");

  const totalText = cart.getTotal().toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const promotion = getKeychainPromotion();

  const message = [
    "🏁 *NOVO ORÇAMENTO — GÊNESIS STORE* 🏁",
    "",
    "Olá equipe Gênesis Racing! Montei meu carrinho no catálogo e gostaria de solicitar esse orçamento:",
    "",
    "📋 *ITENS DO PEDIDO:*",
    itemsListText,
    "",
    `💰 *VALOR ESTIMADO:* ${totalText}`,
    ...(promotion.savings > 0 ? [`🏷️ Promoções de chaveiros aplicadas (economia de ${promotion.savings.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}).`] : []),
    "",
    "👤 *DADOS PARA COMBINAR A ENTREGA:*",
    `- Nome: ${name}`,
    `- Cidade/UF: ${city}`,
    "",
    "Gostaria de confirmar a disponibilidade dos modelos e combinar os prazos de entrega e pagamento. Obrigado!"
  ].join("\n");

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener");
}

// Inicialização de eventos e filtros
document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  renderProductDetailPage();

  cart.subscribe(updateCartUI);
  updateCartUI();

  document.addEventListener("click", event => {
    const button = event.target instanceof Element ? event.target.closest("[data-remove-cart-index]") : null;
    if (!button || button.disabled) return;
    const row = button.closest(".cart-item");
    const key = row?.dataset.cartKey;
    if (!row || !key) return;
    button.disabled = true;
    row.classList.add("is-dissolving");
    window.setTimeout(() => {
      const [id, ...variantParts] = key.split("|");
      const variant = variantParts.join("|");
      const index = cart.items.findIndex(item => item.id === id && item.variant === variant);
      if (index >= 0) cart.removeItem(index);
    }, 280);
  });

  ["cartCustomerName", "cartCustomerCity", "orderPrivacyConsent"].forEach(id => {
    const field = document.getElementById(id);
    field?.addEventListener("input", () => field.classList.remove("field-error"));
    field?.addEventListener("change", () => field.classList.remove("field-error"));
  });

  // Filtros de Categoria (caso esteja em catalogo.html)
  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const category = btn.getAttribute("data-filter") || "all";
      renderProducts(category);
    });
  });

  // Botões do Carrinho
  document.getElementById("openCartBtn")?.addEventListener("click", openCartDrawer);
  document.getElementById("closeCartBtn")?.addEventListener("click", closeCartDrawer);
  document.getElementById("cartOverlay")?.addEventListener("click", closeCartDrawer);
  document.getElementById("sendWhatsAppBtn")?.addEventListener("click", handleSendWhatsAppOrder);

  document.addEventListener("keydown", event => {
    const drawer = document.getElementById("cartDrawer");
    if (!drawer?.classList.contains("open")) return;
    if (event.key === "Escape") {
      closeCartDrawer();
      return;
    }
    if (event.key !== "Tab") return;
    const focusable = [...drawer.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])')];
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  // Menu Mobile
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function() {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.textContent = isOpen ? "FECHAR" : "MENU";
      menuToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
    });
    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "MENU";
        menuToggle.setAttribute("aria-label", "Abrir menu");
      });
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && navLinks.classList.contains("open")) {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "MENU";
        menuToggle.setAttribute("aria-label", "Abrir menu");
        menuToggle.focus();
      }
    });
  }
});
