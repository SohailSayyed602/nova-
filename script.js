document.addEventListener("DOMContentLoaded", function () {
const hamburger = document.querySelector('.hamburger');
  const drawer = document.getElementById('mobileNav');
  const closeBtn = drawer.querySelector('.close-drawer');
  const scrim = document.getElementById('scrim');

  function toggleMenu() {
      document.getElementById("moblieMenu").classList.toggle("active");
    }

  function openNav(){
    drawer.classList.add('open');
    scrim.classList.add('show');
    hamburger.setAttribute('aria-expanded','true');
    drawer.setAttribute('aria-hidden','false');
  }
  function closeNav(){
    drawer.classList.remove('open');
    scrim.classList.remove('show');
    hamburger.setAttribute('aria-expanded','false');
    drawer.setAttribute('aria-hidden','true');
  }
  hamburger.addEventListener('click', openNav);
  closeBtn.addEventListener('click', closeNav);
  scrim.addEventListener('click', closeNav);
  window.addEventListener('keydown', e => { if (e.key === 'Escape') closeNav(); });

  window.closeNav = closeNav;

  const slider = document.querySelector(".slides"); 
  const slides = document.querySelectorAll(".slides img"); 
  let index = 0;
  const total = slides.length;

  function goToSlide(i) {
    index = (i + total) % total; 
    slider.style.transform = `translateX(-${index * 100}%)`;
  }

  let timer = setInterval(function () {
    goToSlide(index + 1);
  }, 5000);

  const prev = document.querySelector(".prev");
  const next = document.querySelector(".next");

  if (prev) {
    prev.addEventListener("click", function () {
      clearInterval(timer);
      goToSlide(index - 1);
    });
  }

  if (next) {
    next.addEventListener("click", function () {
      clearInterval(timer);
      goToSlide(index + 1);
    });
  }
});
