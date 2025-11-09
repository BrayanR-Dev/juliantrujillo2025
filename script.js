// Función para ajustar dinámicamente el tamaño del modal
function adjustModalSize(modal) {
  modal.style.width = `${window.innerWidth}px`;
  modal.style.height = `${window.innerHeight}px`;
}

// Funcion para abrir el modal
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  modal.showModal();
}

// Funcion para cerrar el modal
function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  modal.close();
}

// ACORDEON

function toggleAccordion(id) {
  const content = document.getElementById(`content-${id}`);
  const icon = document.getElementById(`icon-${id}`);

  if (content.style.maxHeight && content.style.maxHeight !== "0px") {
    // Cerrar acordeon suavemente
    content.style.maxHeight = null;
    icon.classList.remove("rotate-180");
  } else {
    // Abrir acordeon suavemente
    content.style.maxHeight = content.scrollHeight + "px";
    icon.classList.add("rotate-180");
  }
}

// CHECKBOXES
function togglePrecio(event) {
  const checkbox = event.target;
  const precioId = checkbox.dataset.precio;
  const precioElement = document.getElementById(precioId);

  if (checkbox.checked) {
    precioElement.classList.remove("hidden");
    precioElement.classList.add("font-bold");
  } else {
    precioElement.classList.add("hidden");
    precioElement.classList.remove("font-bold");
  }
}

// Asignar eventos a todos los checkboxes
document.querySelectorAll("[data-precio]").forEach((checkbox) => {
  checkbox.addEventListener("change", togglePrecio);
});

// ==== CAROUSEL ====
const carousels = [
  {
    id: "carousel1",
    prev: "prev1",
    next: "next1",
    indicators: document.querySelectorAll(".indicator1"),
  },
  {
    id: "carousel2",
    prev: "prev2",
    next: "next2",
    indicators: document.querySelectorAll(".indicator2"),
  },
  {
    id: "carousel3",
    prev: "prev3",
    next: "next3",
    indicators: document.querySelectorAll(".indicator3"),
  },
  {
    id: "carousel4",
    prev: "prev4",
    next: "next4",
    indicators: document.querySelectorAll(".indicator4"),
  },
  {
    id: "carousel5",
    prev: "prev5",
    next: "next5",
    indicators: document.querySelectorAll(".indicator5"),
  },
  {
    id: "carousel6",
    prev: "prev6",
    next: "next6",
    indicators: document.querySelectorAll(".indicator6"),
  },
  {
    id: "carousel7",
    prev: "prev7",
    next: "next7",
    indicators: document.querySelectorAll(".indicator7"),
  },
  {
    id: "carousel8",
    prev: "prev8",
    next: "next8",
    indicators: document.querySelectorAll(".indicator8"),
  },
  {
    id: "carousel9",
    prev: "prev9",
    next: "next9",
    indicators: document.querySelectorAll(".indicator9"),
  },
];

carousels.forEach((carouselObj, index) => {
  const carousel = document.getElementById(carouselObj.id);
  const prevBtn = document.getElementById(carouselObj.prev);
  const nextBtn = document.getElementById(carouselObj.next);
  const indicators = carouselObj.indicators;
  let currentIndex = 0;
  let startX = 0;
  let endX = 0;

  function updateCarousel() {
    const slideWidth = carousel.querySelector(".w-full").offsetWidth;
    carousel.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
    indicators.forEach((indicator, i) => {
      if (i === currentIndex) {
        indicator.classList.add("indicator-active");
      } else {
        indicator.classList.remove("indicator-active");
        indicator.classList.add("indicator-base");
      }
    });
  }

  function handleTouchStart(event) {
    startX = event.touches[0].clientX;
  }

  function handleTouchMove(event) {
    endX = event.touches[0].clientX;
  }

  function handleTouchEnd() {
    const threshold = 50; // Minimum distance to trigger a slide
    const distance = endX - startX;
    if (distance > threshold) {
      currentIndex = Math.max(0, currentIndex - 1);
    } else if (distance < -threshold) {
      currentIndex = Math.min(carousel.children.length - 1, currentIndex + 1);
    }
    updateCarousel();
  }

  prevBtn.addEventListener("click", () => {
    currentIndex = Math.max(0, currentIndex - 1);
    updateCarousel();
  });

  nextBtn.addEventListener("click", () => {
    currentIndex = Math.min(carousel.children.length - 1, currentIndex + 1);
    updateCarousel();
  });

  // Agregar eventos tactiles con passive: true
  carousel.addEventListener("touchstart", handleTouchStart, { passive: true });
  carousel.addEventListener("touchmove", handleTouchMove, { passive: true });
  carousel.addEventListener("touchend", handleTouchEnd, { passive: true });

  updateCarousel();
});

//====  BOTON ====
const centralURL = "https://reservatucarro.com";
const links = document.querySelectorAll(".dynamic-link-armenia");
links.forEach((link) => {
  link.href = centralURL;
});

// Define URLs centralizadas
const urlGroup1 = "https://reservatucarro.com";

// Asigna URLs al grupo 1
document.querySelectorAll(".link-reservas").forEach((link) => {
  link.href = urlGroup1;
});

document.addEventListener("DOMContentLoaded", function () {
  for (let i = 1; i <= 7; i++) {
    const content = document.getElementById(`content-item-${i}`);
    const icon = document.getElementById(`icon-item-${i}`);

    if (content) {
      content.style.maxHeight = content.scrollHeight + "px";
    }
    if (icon) {
      icon.classList.add("rotate-180");
    }
  }
});
