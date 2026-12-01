const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!open));
    nav.classList.toggle("open", !open);
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuButton.setAttribute("aria-expanded", "false");
      nav.classList.remove("open");
    });
  });
}

let cartItems = 0;
document.querySelectorAll(".add-button").forEach((button) => {
  button.addEventListener("click", () => {
    cartItems += 1;
    document.querySelectorAll(".cart-count").forEach((count) => {
      count.textContent = String(cartItems);
      count.classList.add("bump");
      setTimeout(() => count.classList.remove("bump"), 300);
    });
    button.classList.add("added");
    button.textContent = "✓";
    setTimeout(() => {
      button.classList.remove("added");
      button.textContent = "+";
    }, 900);
  });
});

const contactForm = document.querySelector(".contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const submitButton = contactForm.querySelector("button");
    submitButton.textContent = "Enquiry sent ✓";
    contactForm.reset();
  });
}
