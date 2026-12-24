// slider main or 1 start
var swiper = new Swiper(".mySwiper", {
  pagination: {
    el: ".swiper-pagination",
  },
});
// slider main or 1 end
// slider 2 start
var swiper = new Swiper(".mySwiper2", {
  slidesPerView: 5,
  spaceBetween: 10,
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
    breakpoints: {
    1024: {
      slidesPerView: 5,
      spaceBetween: 20,
    },

    440: {
      slidesPerView: 2.5,
      spaceBetween: 12,
    },
  },
});

// slider 2 end
// slider last start
var swiper = new Swiper(".mySwiper3", {
  slidesPerView: 5,
  spaceBetween: 10,
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
    breakpoints: {
    1024: {
      slidesPerView: 5,
      spaceBetween: 20,
    },

    440: {
      slidesPerView: 2.5,
      spaceBetween: 12,
    },
  },
});

// slider last end
// last slider start
var swiper = new Swiper(".mySwiperlast", {
  slidesPerView: 4,
  spaceBetween: 10,
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
    breakpoints: {
    1024: {
      slidesPerView: 5,
      spaceBetween: 20,
    },

    440: {
      slidesPerView: 3.5,
      spaceBetween: 12,
    },
  },
});
// last slider end
// more text start
const description = document.getElementById("description");
const toggleBtn = document.getElementById("toggleBtn");

toggleBtn.addEventListener("click", () => {
  description.classList.toggle("line-clamp-1");

  if (description.classList.contains("line-clamp-1")) {
    toggleBtn.textContent = "نمایش بیشتر";
  } else {
    toggleBtn.textContent = "نمایش کمتر";
  }
});
// more text end
// swiper last 2 start 
var swiper = new Swiper(".mySwiperlast2", {
  slidesPerView: 4,
  spaceBetween: 10,
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
    breakpoints: {
    1024: {
      slidesPerView: 5,
      spaceBetween: 20,
    },

    440: {
      slidesPerView: 3.5,
      spaceBetween: 10,
    },
  },
});