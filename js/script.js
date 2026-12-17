
/* =====================================
   VFBOX ACADEMIA
   JAVASCRIPT PRINCIPAL
===================================== */


/* =====================================
   CONFIGURAÇÕES
===================================== */

// WhatsApp oficial: código do país + DDD + número.
// Exemplo: 5581999999999
const WHATSAPP_NUMBER = "";

// Coloque os links dos vídeos oficiais.
// Exemplo: https://www.youtube.com/watch?v=XXXXXXXXXXX

const VIDEO_LINKS = {
  VIDEO_1: "",
  VIDEO_2: "",
  VIDEO_3: ""
};


/* =====================================
   ELEMENTOS PRINCIPAIS
===================================== */

const menuToggle = document.querySelector("#menuToggle");
const mainNav = document.querySelector("#mainNav");

const modal = document.querySelector("#authModal");
const authTitle = document.querySelector("#authTitle");
const authSubmit = document.querySelector("#authSubmit");
const authFeedback = document.querySelector("#authFeedback");
const authForm = document.querySelector("#authForm");

const contactForm = document.querySelector("#contactForm");

const videoModal = document.querySelector("#videoModal");
const videoFrame = document.querySelector("#videoFrame");
const closeVideo = document.querySelector("#closeVideo");

let authMode = "login";

let previousFocus = null;


/* =====================================
   MENU MOBILE
===================================== */

function closeMenu() {
  if (!mainNav || !menuToggle) return;

  mainNav.classList.remove("open");

  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Abrir menu");
}

menuToggle?.addEventListener("click", () => {

  const isOpen = mainNav.classList.toggle("open");

  menuToggle.setAttribute(
    "aria-expanded",
    String(isOpen)
  );

  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Fechar menu" : "Abrir menu"
  );

});

mainNav?.querySelectorAll("a").forEach(link => {

  link.addEventListener("click", closeMenu);

});

document.addEventListener("click", event => {

  if (
    mainNav &&
    menuToggle &&
    !mainNav.contains(event.target) &&
    !menuToggle.contains(event.target)
  ) {
    closeMenu();
  }

});

window.addEventListener("resize", () => {

  if (window.innerWidth > 820) {
    closeMenu();
  }

});


/* =====================================
   LOGIN E CADASTRO
===================================== */

function updateAuthMode() {

  if (!authTitle || !authSubmit) return;

  const register = authMode === "register";

  authTitle.innerHTML = register
    ? 'CRIE SUA CONTA <em>VFBOX</em>'
    : 'BEM-VINDO À <em>VFBOX</em>';

  authSubmit.textContent = register
    ? "CRIAR CONTA"
    : "ENTRAR";

  document.querySelectorAll("[data-tab]").forEach(tab => {

    const selected = tab.dataset.tab === authMode;

    tab.classList.toggle("selected", selected);

    tab.setAttribute(
      "aria-selected",
      String(selected)
    );

  });

  const passwordInput = authForm?.querySelector(
    '[name="password"]'
  );

  if (passwordInput) {

    passwordInput.autocomplete = register
      ? "new-password"
      : "current-password";

  }

  if (authFeedback) {
    authFeedback.textContent = "";
  }

}


function openAuth(mode = "login") {

  if (!modal) return;

  previousFocus = document.activeElement;

  authMode = mode;

  updateAuthMode();

  modal.classList.add("open");

  modal.setAttribute("aria-hidden", "false");

  document.body.classList.add("modal-open");

  modal.querySelector("input")?.focus();

}


function closeAuth() {

  if (!modal) return;

  modal.classList.remove("open");

  modal.setAttribute("aria-hidden", "true");

  document.body.classList.remove("modal-open");

  if (authFeedback) {
    authFeedback.textContent = "";
  }

  previousFocus?.focus();

}


// Abrir login e cadastro.

document.querySelectorAll("[data-open-auth]").forEach(button => {

  button.addEventListener("click", () => {

    openAuth(button.dataset.mode || "login");

  });

});


// Fechar modal.

document.querySelectorAll("[data-close-auth]").forEach(button => {

  button.addEventListener("click", closeAuth);

});


// Alternar entre login e cadastro.

document.querySelectorAll("[data-tab]").forEach(tab => {

  tab.addEventListener("click", () => {

    authMode = tab.dataset.tab;

    updateAuthMode();

  });

});


// Fechar clicando no fundo.

modal?.addEventListener("click", event => {

  if (event.target === modal) {
    closeAuth();
  }

});


/* =====================================
   FORMULÁRIO DE AUTENTICAÇÃO
===================================== */

authForm?.addEventListener("submit", event => {

  event.preventDefault();

  if (!authFeedback) return;

  const form = new FormData(authForm);

  const email = String(
    form.get("email") || ""
  ).trim();

  const password = String(
    form.get("password") || ""
  );

  if (!email || !password) {

    authFeedback.textContent =
      "Preencha seu e-mail e sua senha.";

    return;

  }

  if (password.length < 6) {

    authFeedback.textContent =
      "Sua senha precisa ter pelo menos 6 caracteres.";

    return;

  }

  authFeedback.textContent =
    authMode === "register"
      ? "Cadastro demonstrativo. Conecte o Supabase para criar sua conta."
      : "Login demonstrativo. Conecte o Supabase para acessar sua conta.";

});


/* =====================================
   WHATSAPP
===================================== */

function openWhatsApp(message) {

  if (!WHATSAPP_NUMBER) {

    alert(
      "O WhatsApp oficial ainda não foi configurado. Preencha WHATSAPP_NUMBER no script.js."
    );

    return;

  }

  const number = WHATSAPP_NUMBER.replace(/\D/g, "");

  if (!/^\d{12,13}$/.test(number)) {

    alert(
      "Confira o número do WhatsApp. Use o formato 5581999999999."
    );

    return;

  }

  const url =
    `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank", "noopener,noreferrer");

}


// Formulário de contato.

contactForm?.addEventListener("submit", event => {

  event.preventDefault();

  const form = new FormData(contactForm);

  const name = String(
    form.get("name") || ""
  ).trim();

  const phone = String(
    form.get("phone") || ""
  ).trim();

  const interest = String(
    form.get("interest") || ""
  ).trim();

  if (!name || !phone || !interest) {

    alert("Preencha todos os campos.");

    return;

  }

  const message = `
Olá! Meu nome é ${name}.

Meu WhatsApp: ${phone}.

Tenho interesse em: ${interest}.

Gostaria de receber mais informações sobre a VFBOX Academia.
  `;

  openWhatsApp(message);

});


// Botão flutuante do WhatsApp.

const floatingWhatsapp = document.querySelector(
  "#floatingWhatsapp"
);

floatingWhatsapp?.addEventListener("click", event => {

  if (!WHATSAPP_NUMBER) return;

  event.preventDefault();

  openWhatsApp(
    "Olá! Gostaria de conhecer melhor a VFBOX Academia."
  );

});


/* =====================================
   ANIMAÇÕES AO ROLAR
===================================== */

const revealElements = document.querySelectorAll(
  ".reveal, .section, .plan-card, .team-card, .video-card"
);

revealElements.forEach(element => {

  element.classList.add("reveal");

});

const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

if (
  "IntersectionObserver" in window &&
  !reduceMotion
) {

  const revealObserver = new IntersectionObserver(

    (entries, observer) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add("visible");

          observer.unobserve(entry.target);

        }

      });

    },

    {
      threshold: 0.12,
      rootMargin: "0px 0px -30px 0px"
    }

  );

  revealElements.forEach(element => {

    revealObserver.observe(element);

  });

} else {

  revealElements.forEach(element => {

    element.classList.add("visible");

  });

}


/* =====================================
   CABEÇALHO AO ROLAR
===================================== */

const header = document.querySelector(".header");

function updateHeader() {

  if (!header) return;

  header.classList.toggle(
    "scrolled",
    window.scrollY > 50
  );

}

window.addEventListener(
  "scroll",
  updateHeader,
  { passive: true }
);

updateHeader();


/* =====================================
   VÍDEOS
===================================== */

function getYoutubeEmbed(url) {

  try {

    const parsed = new URL(url);

    let videoId = "";

    if (
      parsed.hostname === "youtu.be" ||
      parsed.hostname === "www.youtu.be"
    ) {

      videoId = parsed.pathname.slice(1);

    } else if (
      parsed.hostname.includes("youtube.com")
    ) {

      videoId = parsed.searchParams.get("v") || "";

      if (parsed.pathname.startsWith("/shorts/")) {

        videoId = parsed.pathname.split("/")[2] || "";

      }

      if (parsed.pathname.startsWith("/embed/")) {

        videoId = parsed.pathname.split("/")[2] || "";

      }

    }

    if (!/^[a-zA-Z0-9_-]{11}$/.test(videoId)) {
      return "";
    }

    return (
      "https://www.youtube-nocookie.com/embed/" +
      encodeURIComponent(videoId) +
      "?autoplay=1"
    );

  } catch {

    return "";

  }

}


function openVideoModal(videoKey) {

  if (!videoModal || !videoFrame) return;

  const videoURL = VIDEO_LINKS[videoKey];

  if (!videoURL) {

    alert(
      "Adicione o link oficial deste vídeo no objeto VIDEO_LINKS do script.js."
    );

    return;

  }

  const embedURL = getYoutubeEmbed(videoURL);

  if (!embedURL) {

    alert(
      "Link de vídeo inválido. Confira o endereço do YouTube."
    );

    return;

  }

  videoFrame.src = embedURL;

  videoModal.classList.add("open");

  videoModal.setAttribute("aria-hidden", "false");

  document.body.classList.add("modal-open");

}


function closeVideoModal() {

  if (!videoModal) return;

  videoModal.classList.remove("open");

  videoModal.setAttribute("aria-hidden", "true");

  if (videoFrame) {

    videoFrame.src = "";

  }

  document.body.classList.remove("modal-open");

}


// Abrir vídeos.

document.querySelectorAll("[data-video]").forEach(button => {

  button.addEventListener("click", () => {

    openVideoModal(button.dataset.video);

  });

});


// Fechar vídeos.

closeVideo?.addEventListener(
  "click",
  closeVideoModal
);

videoModal?.addEventListener("click", event => {

  if (event.target === videoModal) {

    closeVideoModal();

  }

});


/* =====================================
   BOTÕES DE VOLTAR AO TOPO
===================================== */

document.querySelectorAll("[data-back-top]").forEach(button => {

  button.addEventListener("click", () => {

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  });

});


/* =====================================
   ANO AUTOMÁTICO
===================================== */

const yearElement = document.querySelector("#year");

if (yearElement) {

  yearElement.textContent =
    new Date().getFullYear();

}


/* =====================================
   INICIALIZAÇÃO
===================================== */

document.addEventListener("DOMContentLoaded", () => {

  document.body.classList.add("site-loaded");

  console.log(
    "VFBOX Academia carregada com sucesso!"
  );

});
