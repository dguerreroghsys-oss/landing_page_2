const PHONE_NUMBER = "5491171283985";

const menuToggle = document.getElementById("menuToggle");
const mainMenu = document.getElementById("mainMenu");
const contactForm = document.getElementById("contactForm");
const heroCopyBlock = document.querySelector(".hero-copy-block");
const heroMediaWrap = document.querySelector(".hero-media-wrap");
const heroImage = document.querySelector(".hero-img");

if (menuToggle && mainMenu) {
  const closeMenu = () => {
    mainMenu.classList.remove("is-open");
    menuToggle.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = mainMenu.classList.toggle("is-open");
    menuToggle.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  mainMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      closeMenu();
    });
  });

  document.addEventListener("click", (event) => {
    if (!mainMenu.classList.contains("is-open")) {
      return;
    }

    const target = event.target;
    if (target instanceof Node && !mainMenu.contains(target) && !menuToggle.contains(target)) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });
}

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const name = String(formData.get("name") || "").trim();
    const company = String(formData.get("company") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (!name) {
      alert("Por favor completa tu nombre.");
      return;
    }

    const parts = [
      `Hola, soy ${name}.`,
      "Quiero solicitar asistencia tecnica con Guerrero e Hijos."
    ];

    if (company) {
      parts.push(`Empresa: ${company}.`);
    }

    if (message) {
      parts.push(`Detalle: ${message}.`);
    }

    const whatsappUrl = `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(parts.join(" "))}`;
    window.open(whatsappUrl, "_blank", "noopener");
  });
}

const syncHeroMediaHeight = () => {
  if (!heroCopyBlock || !heroMediaWrap || !heroImage) {
    return;
  }

  if (window.innerWidth <= 1080) {
    heroMediaWrap.style.removeProperty("height");
    heroImage.style.removeProperty("height");
    return;
  }

  const copyHeight = Math.ceil(heroCopyBlock.getBoundingClientRect().height);
  heroMediaWrap.style.height = `${copyHeight}px`;
  heroImage.style.height = `${copyHeight}px`;
};

let resizeTimer;
window.addEventListener("resize", () => {
  window.clearTimeout(resizeTimer);
  resizeTimer = window.setTimeout(syncHeroMediaHeight, 120);
});

window.addEventListener("load", syncHeroMediaHeight);
syncHeroMediaHeight();

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && revealElements.length > 0) {
  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.2 }
  );

  revealElements.forEach((element) => {
    observer.observe(element);
  });
}
