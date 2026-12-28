// Replace with your real WhatsApp number (country code + number, no "+" or spaces)
const WHATSAPP_NUMBER = "60123456789";

// 1. Mobile Navigation Menu
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

// Close mobile menu after clicking a section link
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// 2. FAQ Accordion (opens clicked item and closes any other open item)
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  const questionBtn = item.querySelector(".faq-question");

  questionBtn.addEventListener("click", () => {
    const isAlreadyOpen = item.classList.contains("open");

    // Close all FAQ items first
    faqItems.forEach((otherItem) => {
      otherItem.classList.remove("open");
      otherItem.querySelector(".faq-question").setAttribute("aria-expanded", "false");
    });

    // If the clicked item was closed, open it
    if (!isAlreadyOpen) {
      item.classList.add("open");
      questionBtn.setAttribute("aria-expanded", "true");
    }
  });
});

// 3. Quick Booking Modal & Pre-filled WhatsApp Message
const modal = document.getElementById("bookingModal");
const closeModalBtn = document.getElementById("closeModal");
const selectedPlanName = document.getElementById("selectedPlanName");
const bookingForm = document.getElementById("bookingForm");
const studentNameInput = document.getElementById("studentName");
const subjectSelect = document.getElementById("subject");
const preferredDayInput = document.getElementById("preferredDay");
const formError = document.getElementById("formError");

let activePlan = "";

function openModal(plan) {
  activePlan = plan;
  selectedPlanName.textContent = plan;
  formError.hidden = true;
  modal.hidden = false;
  studentNameInput.focus();
}

function closeModal() {
  modal.hidden = true;
}

// Open the popup when any "Choose ..." button is clicked
document.querySelectorAll(".choose-plan").forEach((button) => {
  button.addEventListener("click", () => {
    openModal(button.dataset.plan);
  });
});

// Close popup with the X button, clicking outside the card, or pressing Escape
closeModalBtn.addEventListener("click", closeModal);

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modal.hidden) {
    closeModal();
  }
});

// Build a WhatsApp chat link with the user's booking details
bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = studentNameInput.value.trim();
  const subject = subjectSelect.value;
  const preferredDay = preferredDayInput.value.trim() || "flexible";

  if (!name) {
    formError.textContent = "Please enter your name before continuing.";
    formError.hidden = false;
    studentNameInput.focus();
    return;
  }

  const message =
    `Hi TutorHop! My name is ${name}. ` +
    `I'd like to book the ${activePlan} for ${subject} (preferred time: ${preferredDay}).`;

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");

  bookingForm.reset();
  closeModal();
});