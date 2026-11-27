
// MOBILE NAVIGATION
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");

  const isOpen = navLinks.classList.contains("active");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

// CLOSE MENU AFTER CLICKING A LINK
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuToggle.textContent = "☰";
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// BACK TO TOP BUTTON
const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

// GALLERY LIGHTBOX
const galleryImages = document.querySelectorAll(".gallery-grid img");

galleryImages.forEach(image => {
  image.addEventListener("click", () => {
    const lightbox = document.createElement("div");
    lightbox.className = "lightbox";

    const largeImage = document.createElement("img");
    largeImage.src = image.src;
    largeImage.alt = image.alt;

    const closeButton = document.createElement("button");
    closeButton.className = "lightbox-close";
    closeButton.innerHTML = "&times;";
    closeButton.setAttribute("aria-label", "Close image");

    lightbox.appendChild(largeImage);
    lightbox.appendChild(closeButton);
    document.body.appendChild(lightbox);

    function closeLightbox() {
      lightbox.remove();
      document.removeEventListener("keydown", handleEscape);
    }

    function handleEscape(event) {
      if (event.key === "Escape") {
        closeLightbox();
      }
    }

    closeButton.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", event => {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", handleEscape);
  });
});

// BOOKING FORM
const bookingForm = document.getElementById("booking-form");
const formMessage = document.getElementById("form-message");
const dateInput = document.getElementById("date");

// Prevent selecting past dates
const today = new Date();
const localToday = new Date(
  today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

dateInput.min = localToday;

bookingForm.addEventListener("submit", event => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const service = document.getElementById("service").value;
  const date = dateInput.value;

  if (!/^[0-9]{10}$/.test(phone)) {
    formMessage.textContent =
      "Please enter a valid 10-digit phone number.";
    formMessage.style.color = "red";
    return;
  }

  if (!name || !service || !date) {
    formMessage.textContent =
      "Please fill in all the required details.";
    formMessage.style.color = "red";
    return;
  }

  const selectedDate = new Date(date + "T00:00:00");
  const currentDate = new Date();
  currentDate.setHours(0, 0, 0, 0);

  if (selectedDate < currentDate) {
    formMessage.textContent =
      "Please choose today or a future date.";
    formMessage.style.color = "red";
    return;
  }

  formMessage.textContent =
    `Thank you, ${name}! Your ${service} appointment request for ${date} has been received in this demo.`;
  formMessage.style.color = "green";

  bookingForm.reset();
  dateInput.min = localToday;
});
