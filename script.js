const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "×" : "☰";
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    });
  });
}

document.getElementById("year").textContent = new Date().getFullYear();

const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(contactForm);
    const name = formData.get("name").trim();
    const email = formData.get("email").trim();
    const service = formData.get("service");
    const message = formData.get("message").trim();

    const subject = encodeURIComponent(`Website enquiry from ${name}`);
    const body = encodeURIComponent(
      `Hello Shaik Muneer,\n\nI would like to enquire about your website services.\n\nName: ${name}\nEmail: ${email}\nService: ${service}\n\nProject details:\n${message}\n\nThank you.`
    );

    document.getElementById("formStatus").textContent =
      "Your email app should open with the enquiry details. Please review and send it.";
    window.location.href = `mailto:shaikmuneer4444@gmail.com?subject=${subject}&body=${body}`;
  });
}
