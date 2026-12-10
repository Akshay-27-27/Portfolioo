// Shared JavaScript for navigation, footer year and the sample contact form.
document.querySelectorAll(".year").forEach((item) => {
  item.textContent = new Date().getFullYear();
});

const menuButton = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav");

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const opened = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(opened));
  });
}

// This is a front-end demo. It validates input and displays a confirmation;
// it does not transmit or store form submissions.
const form = document.querySelector("#contactForm");
if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const visitor = document.querySelector("#name").value.trim();
    document.querySelector("#formStatus").textContent =
      `Thanks, ${visitor}! Your demo message has been recorded on this page.`;
    form.reset();
  });
}
