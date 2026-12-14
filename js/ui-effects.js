/* Efeitos de interface opcionais; preserva o uso por toque e teclado. */
document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("js-enabled");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  // Efeito de texto que troca frases curtas sem alterar a mensagem principal.
  const eyebrow = document.querySelector(".hero-copy .eyebrow");
  if (eyebrow && !reducedMotion) {
    const phrases = ["Criações oficiais da equipe", "Identidade Gênesis Racing", "Ideias em movimento"];
    let phraseIndex = 0;
    window.setInterval(() => {
      phraseIndex = (phraseIndex + 1) % phrases.length;
      eyebrow.classList.add("is-changing");
      window.setTimeout(() => {
        eyebrow.textContent = phrases[phraseIndex];
        eyebrow.classList.remove("is-changing");
      }, 170);
    }, 3600);
  }
  document.querySelectorAll(".hero-copy h1").forEach(title => title.classList.add("text-appearing"));

  // Skeleton só fica ativo enquanto a imagem realmente está carregando.
  const watchImage = image => {
    const frame = image.closest(".product-img-wrap, .product-detail-img-main, .cart-item-img, .product-gallery-thumb");
    if (!frame) return;
    if (image.complete) {
      frame.classList.add(image.naturalWidth ? "is-loaded" : "is-failed");
      return;
    }
    frame.classList.add("media-skeleton");
    image.addEventListener("load", () => frame.classList.add("is-loaded"), { once: true });
    image.addEventListener("error", () => frame.classList.add("is-failed"), { once: true });
  };
  document.querySelectorAll("img").forEach(watchImage);
  new MutationObserver(records => records.forEach(record => record.addedNodes.forEach(node => {
    if (!(node instanceof Element)) return;
    if (node instanceof HTMLImageElement) watchImage(node);
    node.querySelectorAll?.("img").forEach(watchImage);
  }))).observe(document.body, { childList: true, subtree: true });

  // Delegated events also work for product cards created after a filter change.
  document.addEventListener("click", event => {
    const favorite = event.target instanceof Element ? event.target.closest(".favorite-toggle") : null;
    if (!favorite) return;
    const pressed = favorite.getAttribute("aria-pressed") !== "true";
    favorite.setAttribute("aria-pressed", String(pressed));
    favorite.setAttribute("aria-label", pressed ? "Remover dos favoritos" : "Adicionar aos favoritos");
    favorite.dispatchEvent(new CustomEvent("genesis:favorite-change", { bubbles: true, detail: { pressed } }));
  });

  let toastTimer = 0;
  const toast = document.createElement("div");
  toast.className = "quick-toast";
  toast.setAttribute("role", "status");
  toast.setAttribute("aria-live", "polite");
  document.body.append(toast);
  const announce = message => {
    toast.innerHTML = '<span class="quick-toast__check" aria-hidden="true">✓</span><span></span>';
    toast.lastElementChild.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2400);
  };
  document.addEventListener("genesis:cart-added", event => {
    const target = event.detail?.button;
    if (target instanceof HTMLElement) {
      const icon = target.querySelector("svg");
      if (icon) {
        const original = icon.innerHTML;
        icon.innerHTML = '<path d="m5 12 4 4L19 6" stroke-linecap="round" stroke-linejoin="round"/>';
        icon.classList.add("success-check");
        window.setTimeout(() => { if (icon.isConnected) { icon.innerHTML = original; icon.classList.remove("success-check"); } }, 1000);
      }
    }
    announce(event.detail?.message || "Item adicionado ao carrinho.");
    if (reducedMotion) return;
    const burst = document.createElement("div");
    burst.className = "confetti-burst";
    burst.setAttribute("aria-hidden", "true");
    const colors = ["#ffb800", "#1753dc", "#f34c91", "#ffffff"];
    for (let index = 0; index < 22; index += 1) {
      const piece = document.createElement("i");
      piece.style.setProperty("--x", `${Math.random() * 100}%`);
      piece.style.setProperty("--drift", `${Math.random() * 130 - 65}px`);
      piece.style.setProperty("--confetti", colors[index % colors.length]);
      piece.style.animationDelay = `${Math.random() * 120}ms`;
      burst.append(piece);
    }
    document.body.append(burst);
    window.setTimeout(() => burst.remove(), 1000);
  });
  document.addEventListener("genesis:favorite-change", event => announce(event.detail?.pressed ? "Adicionado aos favoritos nesta visita." : "Removido dos favoritos."));

  const actionSelector = "button, [role='button'], input[type='submit']";
  document.addEventListener("click", event => {
    const action = event.target instanceof Element ? event.target.closest(actionSelector) : null;
    if (!action || reducedMotion) return;
    action.classList.remove("is-pulsing");
    void action.offsetWidth;
    action.classList.add("is-pulsing", "is-elastic");
    window.setTimeout(() => action.classList.remove("is-pulsing", "is-elastic"), 380);
  });

  // Preserve immediate visibility of product photos; mask reveal is decorative only.
  const maskImages = [...document.querySelectorAll(".team-preview-art img")];
  if (!reducedMotion && "IntersectionObserver" in window) {
    const maskObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("mask-revealed");
        maskObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12 });
    maskImages.forEach(image => {
      image.classList.add("mask-reveal");
      maskObserver.observe(image);
    });
  }
  const backToTop = document.createElement("button");

  backToTop.className = "back-to-top";
  backToTop.type = "button";
  backToTop.setAttribute("aria-label", "Voltar ao topo da página");
  backToTop.textContent = "↑";
  backToTop.hidden = true;
  document.body.append(backToTop);

  const updateBackToTop = () => {
    backToTop.hidden = window.scrollY < 500;
  };
  window.addEventListener("scroll", updateBackToTop, { passive: true });
  updateBackToTop();
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
  });

  if (!finePointer || reducedMotion) return;

  const cursor = document.createElement("div");
  cursor.className = "custom-cursor";
  cursor.setAttribute("aria-hidden", "true");
  document.body.append(cursor);
  document.body.classList.add("has-custom-cursor", "has-cursor-spotlight");

  [...document.querySelectorAll(".btn, .btn-buy")].forEach(item => {
    item.classList.add("magnetic");
    item.addEventListener("pointermove", event => {
      const bounds = item.getBoundingClientRect();
      const dx = (event.clientX - bounds.left - bounds.width / 2) * 0.12;
      const dy = (event.clientY - bounds.top - bounds.height / 2) * 0.16;
      item.style.setProperty("--mag-x", `${Math.max(-7, Math.min(7, dx))}px`);
      item.style.setProperty("--mag-y", `${Math.max(-6, Math.min(6, dy))}px`);
    });
    item.addEventListener("pointerleave", () => {
      item.style.setProperty("--mag-x", "0px");
      item.style.setProperty("--mag-y", "0px");
    });
  });

  [...document.querySelectorAll(".product-showcase, .product-card, .info-card, .quote-card, .team-member")].forEach(item => {
    item.classList.add("tilt-card");
    item.addEventListener("pointermove", event => {
      const bounds = item.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      item.style.setProperty("--glow-x", `${((x + .5) * 100).toFixed(1)}%`);
      item.style.setProperty("--glow-y", `${((y + .5) * 100).toFixed(1)}%`);
      item.style.setProperty("--tilt-x", `${(x * 5).toFixed(2)}deg`);
      item.style.setProperty("--tilt-y", `${(-y * 5).toFixed(2)}deg`);
    });
    item.addEventListener("pointerenter", () => item.classList.add("is-expanded"));
    item.addEventListener("pointerleave", () => item.classList.remove("is-expanded"));
    item.addEventListener("pointerleave", () => {
      item.style.setProperty("--tilt-x", "0deg");
      item.style.setProperty("--tilt-y", "0deg");
    });
  });

  let cursorFrame = 0;
  let pointerX = 0;
  let pointerY = 0;
  document.addEventListener("pointermove", event => {
    pointerX = event.clientX;
    pointerY = event.clientY;
    if (cursorFrame) return;
    cursorFrame = requestAnimationFrame(() => {
      cursor.style.left = `${pointerX}px`;
      cursor.style.top = `${pointerY}px`;
      cursor.classList.add("is-visible");
      document.documentElement.style.setProperty("--spotlight-x", `${pointerX}px`);
      document.documentElement.style.setProperty("--spotlight-y", `${pointerY}px`);
      cursorFrame = 0;
    });
  }, { passive: true });

  document.addEventListener("pointerover", event => {
    const target = event.target;
    cursor.classList.toggle("is-active", target instanceof Element && Boolean(target.closest("a, button, [role='button']")));
  });
  document.addEventListener("pointerout", event => {
    if (!event.relatedTarget) cursor.classList.remove("is-visible", "is-active");
  });
});
