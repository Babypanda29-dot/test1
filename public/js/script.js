const loader = document.getElementById("loader");
const navbar = document.getElementById("navbar");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const bookingForm = document.getElementById("bookingForm");
const formStatus = document.getElementById("formStatus");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeLightbox = document.getElementById("closeLightbox");

window.addEventListener("load", () => {
  setTimeout(() => {
    loader.style.opacity = "0";
    loader.style.pointerEvents = "none";
    setTimeout(() => loader.style.display = "none", 500);
  }, 900);

  if (window.gsap) {
    gsap.from("#heroEyebrow", { y: 30, opacity: 0, duration: 0.9, delay: 0.25 });
    gsap.from("#heroTitle", { y: 55, opacity: 0, duration: 1.1, delay: 0.45 });
    gsap.from("#heroSubtitle", { y: 35, opacity: 0, duration: 1, delay: 0.75 });
    gsap.from("#heroActions", { y: 25, opacity: 0, duration: 0.9, delay: 1 });
  }
});

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 50);

  const heroBg = document.querySelector(".hero-bg");
  if (heroBg) {
    heroBg.style.transform = `translateY(${window.scrollY * 0.18}px) scale(1.05)`;
  }
});

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

document.querySelectorAll("#navLinks a").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("active"));
});

if (window.AOS) {
  AOS.init({
    duration: 850,
    once: true,
    offset: 90
  });
}

document.querySelectorAll(".magnetic").forEach(button => {
  button.addEventListener("mousemove", (event) => {
    const rect = button.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    button.style.transform = `translate(${x * 0.12}px, ${y * 0.12}px)`;
  });

  button.addEventListener("mouseleave", () => {
    button.style.transform = "translate(0, 0)";
  });
});

document.querySelectorAll(".gallery-item").forEach(item => {
  item.addEventListener("click", () => {
    const bg = getComputedStyle(item).backgroundImage;
    lightboxImage.style.backgroundImage = bg;
    lightbox.classList.add("active");
  });
});

closeLightbox.addEventListener("click", () => {
  lightbox.classList.remove("active");
});

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    lightbox.classList.remove("active");
  }
});

bookingForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const booking = {
    name: document.getElementById("name").value.trim(),
    email: document.getElementById("email").value.trim(),
    phone: document.getElementById("phone").value.trim(),
    guests: document.getElementById("guests").value,
    date: document.getElementById("date").value,
    time: document.getElementById("time").value,
    occasion: document.getElementById("occasion").value,
    message: document.getElementById("message").value.trim()
  };

  formStatus.textContent = "Confirming your booking...";

  try {
    const response = await fetch("/book", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(booking)
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Booking failed.");
    }

    formStatus.textContent = data.message;
    bookingForm.reset();
  } catch (error) {
    formStatus.textContent = error.message || "Something went wrong. Please try again.";
  }
});
