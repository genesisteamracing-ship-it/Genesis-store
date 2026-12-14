/* Preferência de conteúdo externo e carregamento do vídeo após autorização. */
const COOKIE_PREFERENCE_KEY = "genesis_cookie_preferences";

function readExternalPreference() {
  try {
    return localStorage.getItem(COOKIE_PREFERENCE_KEY);
  } catch {
    return null;
  }
}

function saveExternalPreference(value) {
  try {
    localStorage.setItem(COOKIE_PREFERENCE_KEY, value);
  } catch {
    // O conteúdo continua funcionando quando a pessoa autoriza durante a sessão.
  }
}

function loadExternalVideos() {
  document.querySelectorAll("[data-youtube-placeholder]").forEach(placeholder => {
    const videoUrl = placeholder.getAttribute("data-video-src");
    if (!videoUrl || placeholder.querySelector("iframe")) return;

    const frame = document.createElement("iframe");
    frame.className = "phone-video";
    frame.src = videoUrl;
    frame.title = "Vídeo da impressão dos chaveiros Gênesis Racing";
    frame.loading = "lazy";
    frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    frame.allowFullscreen = true;
    placeholder.replaceChildren(frame);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const banner = document.getElementById("cookie-banner");
  const preference = readExternalPreference();

  if (preference === "allow") loadExternalVideos();
  if (banner && !preference) banner.hidden = false;

  const setPreference = value => {
    saveExternalPreference(value);
    if (banner) banner.hidden = true;
    if (value === "allow") loadExternalVideos();
  };

  document.querySelectorAll("[data-accept-external], [data-allow-external]").forEach(button => {
    button.addEventListener("click", () => setPreference("allow"));
  });
  document.querySelectorAll("[data-reject-external]").forEach(button => {
    button.addEventListener("click", () => setPreference("reject"));
  });
  document.querySelectorAll("[data-open-cookie-settings]").forEach(link => {
    link.addEventListener("click", event => {
      if (!banner) return;
      event.preventDefault();
      banner.hidden = false;
      banner.querySelector("button")?.focus();
    });
  });
});
