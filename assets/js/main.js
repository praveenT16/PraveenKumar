/*=============== CHANGE BACKGROUND HEADER ===============*/
function scrollHeader() {
  const header = document.getElementById("header");
  // When the scroll is greater than 50 viewport height, add the scroll-header class to the header tag
  if (this.scrollY >= 50) header.classList.add("scroll-header");
  else header.classList.remove("scroll-header");
}
window.addEventListener("scroll", scrollHeader);

/* Services removed */

/* Work section removed — MixItUp and work handlers cleared to avoid errors */

/*=============== SWIPER TESTIMONIAL ===============*/

let swiperTestimonial = new Swiper(".testimonial__container", {
  spaceBetween: 24,
  loop: true,
  grabCursor: true,
  speed: 700,
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },

  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },

  breakpoints: {
    320: {
      slidesPerView: 1,
    },
    576: {
      slidesPerView: 2,
    },
    768: {
      slidesPerView: 2,
      spaceBetween: 48,
    },
  },
});

// Services carousel removed: no Swiper initialization for services

/*=============== SCROLL SECTIONS ACTIVE LINK ===============*/

const sections = document.querySelectorAll("section[id]");

function scrollActive() {
  const scrollY = window.pageYOffset;

  sections.forEach((current) => {
    const sectionHeight = current.offsetHeight,
      sectionTop = current.offsetTop - 58,
      sectionId = current.getAttribute("id");

    const navLink = document.querySelector(
      ".nav__menu a[href*=" + sectionId + "]"
    );
    if (!navLink) return;

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      navLink.classList.add("active-link");
    } else {
      navLink.classList.remove("active-link");
    }
  });
}
window.addEventListener("scroll", scrollActive);

/*=============== NAV COLOR WHEN FOOTER VISIBLE ===============*/
function handleNavFooter() {
  const nav = document.querySelector(".nav__menu");
  const footer = document.querySelector(".footer");
  if (!nav || !footer) return;
  const footerTop = footer.getBoundingClientRect().top;
  // if footer top is inside or above viewport bottom, mark nav as over footer
  if (footerTop <= window.innerHeight + 4) nav.classList.add("nav--footer");
  else nav.classList.remove("nav--footer");
}

window.addEventListener("scroll", handleNavFooter);
window.addEventListener("resize", handleNavFooter);
// initial check
handleNavFooter();

/*=============== FAQ ACCORDION ===============*/
const faqItems = document.querySelectorAll(".faq__item");

faqItems.forEach((item) => {
  const trigger = item.querySelector(".faq__header");
  if (!trigger) return;

  trigger.addEventListener("click", () => {
    const isOpen = item.classList.contains("faq__item--open");

    faqItems.forEach((otherItem) => {
      otherItem.classList.remove("faq__item--open");
      const otherTrigger = otherItem.querySelector(".faq__header");
      if (otherTrigger) otherTrigger.setAttribute("aria-expanded", "false");
    });

    if (!isOpen) {
      item.classList.add("faq__item--open");
      trigger.setAttribute("aria-expanded", "true");
    }
  });
});

/*=============== LIGHT DARK THEME ===============*/
const themeButton = document.getElementById("theme-button");
const darkTheme = "dark-theme";
const iconTheme = "bx-sun";

// Previously selected theme (default is white/light mode)
const selectedTheme = localStorage.getItem("portfolio-theme");
const selectedIcon = localStorage.getItem("portfolio-icon");

const getCurrentTheme = () =>
  document.body.classList.contains(darkTheme) ? "dark" : "light";
const getCurrentIcon = () =>
  themeButton.classList.contains(iconTheme) ? "bx-sun" : "bx-moon";

if (selectedTheme === "dark") {
  document.body.classList.add(darkTheme);
  if (selectedIcon === "bx-sun") {
    themeButton.classList.add(iconTheme);
  }
}

// Activate / deactivate dark mode manually with the button
themeButton.addEventListener("click", () => {
  document.body.classList.toggle(darkTheme);
  themeButton.classList.toggle(iconTheme);
  localStorage.setItem("portfolio-theme", getCurrentTheme());
  localStorage.setItem("portfolio-icon", getCurrentIcon());
});

/*=============== SCROLL REVEAL ANIMATION ===============*/
const sr = ScrollReveal({
  origin: "top",
  distance: "60px",
  duration: 2500,
  delay: 400,
  reset: true,
});

sr.reveal(`.nav__menu`, {
  delay: 100,
  scale: 0.1,
  origin: "bottom",
  distance: "300px",
});

sr.reveal(`.home__data`);
sr.reveal(`.home__handle`, {
  delay: 100,
});

sr.reveal(`.home__social, .home__scroll`, {
  delay: 100,
  origin: "bottom",
});

sr.reveal(`.about__img`, {
  delay: 100,
  origin: "left",
  scale: 0.9,
  distance: "30px",
});

sr.reveal(`.about__data, .about__description, .about__button-contact`, {
  delay: 100,
  scale: 0.9,
  origin: "right",
  distance: "30px",
});

sr.reveal(`.skills__content`, {
  delay: 100,
  scale: 0.9,
  origin: "bottom",
  distance: "30px",
});

// services reveal removed

sr.reveal(`.work__card`, {
  delay: 100,
  scale: 0.9,
  origin: "bottom",
  distance: "30px",
});

sr.reveal(`.testimonial__container`, {
  delay: 100,
  scale: 0.9,
  origin: "bottom",
  distance: "30px",
});

sr.reveal(`.faq__item`, {
  delay: 100,
  scale: 0.95,
  origin: "bottom",
  distance: "24px",
});

sr.reveal(`.contact__info, .contact__title-info`, {
  delay: 100,
  scale: 0.9,
  origin: "left",
  distance: "30px",
});

sr.reveal(`.contact__form, .contact__title-form`, {
  delay: 100,
  scale: 0.9,
  origin: "right",
  distance: "30px",
});

sr.reveal(`.footer, footer__container`, {
  delay: 100,
  scale: 0.9,
  origin: "bottom",
  distance: "30px",
});


// Arrow buttons navigation
function goNext() {
  activeIndex = (activeIndex + 1) % total;
  updateCoverflow();
}

function goPrev() {
  activeIndex = (activeIndex - 1 + total) % total;
  updateCoverflow();
}

if (
  typeof nextBtn !== "undefined" &&
  typeof prevBtn !== "undefined" &&
  typeof updateCoverflow === "function"
) {
  nextBtn.addEventListener("click", goNext);
  prevBtn.addEventListener("click", goPrev);

  // Arrow key navigation
  window.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") {
      goNext();
    } else if (e.key === "ArrowLeft") {
      goPrev();
    }
  });

  // Initial update
  updateCoverflow();
}
