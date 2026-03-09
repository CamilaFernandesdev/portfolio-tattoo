const navToggle = document.querySelector(".nav__toggle");
const navList = document.querySelector(".nav__list");

if (navToggle && navList) {
  navToggle.addEventListener("click", () => {
    navList.classList.toggle("is-open");
  });

  navList.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      navList.classList.remove("is-open");
    }
  });
}

// Smooth scroll for internal links and "ler mais" buttons
const smoothScrollLinks = document.querySelectorAll(
  'a[href^="#"], button[data-scroll]'
);

smoothScrollLinks.forEach((el) => {
  el.addEventListener("click", (event) => {
    const targetId =
      el instanceof HTMLAnchorElement
        ? el.getAttribute("href")
        : el.getAttribute("data-scroll");

    if (!targetId || !targetId.startsWith("#")) return;

    const targetElement = document.querySelector(targetId);
    if (!targetElement) return;

    event.preventDefault();

    const headerOffset = 72;
    const elementPosition =
      targetElement.getBoundingClientRect().top + window.scrollY;
    const offsetPosition = elementPosition - headerOffset;

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth",
    });
  });
});

// Year in footer
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = String(new Date().getFullYear());
}

// Simple client-side "envio" do formulário
const contactForm = document.querySelector(".contact__form");
if (contactForm instanceof HTMLFormElement) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const name = formData.get("nome");

    alert(
      name
        ? `Obrigada, ${name}! Sua ideia de tattoo foi enviada. Em breve entro em contato.`
        : "Sua ideia de tattoo foi enviada. Em breve entro em contato."
    );

    contactForm.reset();
  });
}

