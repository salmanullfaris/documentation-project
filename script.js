document.addEventListener("DOMContentLoaded", () => {
  const ctaBtn = document.getElementById("cta-btn");
  const contactForm = document.getElementById("contact-form");
  const statusMsg = document.getElementById("form-status");

  // Smooth scroll to contact section on button click
  ctaBtn.addEventListener("click", () => {
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
  });

  // Handle form submission
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();

    if (!name || !email) {
      statusMsg.style.color = "#dc2626";
      statusMsg.textContent = "Please fill in all required fields.";
      return;
    }

    statusMsg.style.color = "#059669";
    statusMsg.textContent = `Thanks, ${name}! Your message has been received.`;
    contactForm.reset();
  });
});
