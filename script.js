// Configure aqui o numero de WhatsApp da ON Studio Tech.
const WHATSAPP_NUMBER = "351900000000";
const WHATSAPP_MESSAGE = "Olá! Gostaria de saber mais sobre os serviços da ON Studio Tech.";

const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
document.querySelectorAll("[data-whatsapp]").forEach((link) => {
  link.setAttribute("href", whatsappUrl);
  link.setAttribute("target", "_blank");
  link.setAttribute("rel", "noopener noreferrer");
});

window.addEventListener("load", () => {
  document.querySelectorAll(".reveal-on-load").forEach((element, index) => {
    setTimeout(() => element.classList.add("is-visible"), index * 140);
  });
});

const landingSlides = Array.from(document.querySelectorAll(".landing-slide"));
const landingDots = document.querySelector(".landing-dots");
const landingNext = document.querySelector(".landing-next");
const landingPrev = document.querySelector(".landing-prev");
let currentLandingSlide = 0;
let landingAutoPlay;

function showLandingSlide(index) {
  currentLandingSlide = (index + landingSlides.length) % landingSlides.length;

  landingSlides.forEach((slide, slideIndex) => {
    slide.classList.toggle("active", slideIndex === currentLandingSlide);
  });

  document.querySelectorAll(".landing-dots button").forEach((dot, dotIndex) => {
    dot.classList.toggle("active", dotIndex === currentLandingSlide);
  });
}

function startLandingAutoPlay() {
  landingAutoPlay = setInterval(() => showLandingSlide(currentLandingSlide + 1), 6500);
}

function resetLandingAutoPlay() {
  clearInterval(landingAutoPlay);
  startLandingAutoPlay();
}

if (landingSlides.length && landingDots && landingNext && landingPrev) {
  landingSlides.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", `Ir para o destaque ${index + 1}`);
    dot.addEventListener("click", () => {
      showLandingSlide(index);
      resetLandingAutoPlay();
    });
    landingDots.appendChild(dot);
  });

  landingNext.addEventListener("click", () => {
    showLandingSlide(currentLandingSlide + 1);
    resetLandingAutoPlay();
  });

  landingPrev.addEventListener("click", () => {
    showLandingSlide(currentLandingSlide - 1);
    resetLandingAutoPlay();
  });

  showLandingSlide(0);
  startLandingAutoPlay();
}

const activeSlider = document.querySelector(".hero:not([hidden]) .slider");
const slides = activeSlider ? Array.from(activeSlider.querySelectorAll(".slide")) : [];
const dotsWrapper = activeSlider ? activeSlider.querySelector(".slider-dots") : null;
const nextButton = activeSlider ? activeSlider.querySelector(".slider-arrow.next") : null;
const prevButton = activeSlider ? activeSlider.querySelector(".slider-arrow.prev") : null;
let currentSlide = 0;
let autoPlay;

function showSlide(index) {
  currentSlide = (index + slides.length) % slides.length;

  slides.forEach((slide, slideIndex) => {
    slide.classList.toggle("active", slideIndex === currentSlide);
  });

  document.querySelectorAll(".slider-dots button").forEach((dot, dotIndex) => {
    dot.classList.toggle("active", dotIndex === currentSlide);
  });
}

function startAutoPlay() {
  autoPlay = setInterval(() => showSlide(currentSlide + 1), 6500);
}

function resetAutoPlay() {
  clearInterval(autoPlay);
  startAutoPlay();
}

if (slides.length && dotsWrapper && nextButton && prevButton) {
  slides.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", `Ir para o slide ${index + 1}`);
    dot.addEventListener("click", () => {
      showSlide(index);
      resetAutoPlay();
    });
    dotsWrapper.appendChild(dot);
  });

  nextButton.addEventListener("click", () => {
    showSlide(currentSlide + 1);
    resetAutoPlay();
  });

  prevButton.addEventListener("click", () => {
    showSlide(currentSlide - 1);
    resetAutoPlay();
  });

  showSlide(0);
  startAutoPlay();
}

const menuToggle = document.querySelector(".menu-toggle");
const menu = document.querySelector(".menu");

menuToggle.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});
