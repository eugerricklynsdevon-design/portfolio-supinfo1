const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-menu a");
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const currentYear = document.getElementById("current-year");

// Menu mobile : ouverture, fermeture et navigation au clavier/tactile.
if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Ouvrir le menu" : "Fermer le menu");
    navMenu.classList.toggle("is-open", !isOpen);
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Ouvrir le menu");
      navMenu.classList.remove("is-open");
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
      navMenu.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Ouvrir le menu");
      navToggle.focus();
    }
  });
}

// Année du pied de page.
if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

// Formulaire en mode mailto : ouvre le logiciel de messagerie du visiteur.
// Pour recevoir les messages directement depuis le site sans logiciel local,
// il faudra connecter un service de formulaire (par exemple Formspree).
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!contactForm.reportValidity()) return;

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subjectValue = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !subjectValue || !message) {
      formStatus.textContent = "Veuillez remplir tous les champs avant de continuer.";
      return;
    }

    const recipient = "leugerrick@gmail.com";
    const subject = encodeURIComponent(subjectValue);
    const body = encodeURIComponent(
      `Nom : ${name}\nAdresse e-mail : ${email}\n\nMessage :\n${message}`
    );

    formStatus.textContent = "Votre application de messagerie va s'ouvrir. Vérifiez le message puis envoyez-le depuis cette application.";
    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
  });
}
