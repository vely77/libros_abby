let prevScrollPos = window.pageYOffset;
window.onscroll = function() {
    let currentScrollPos = window.pageYOffset;
    if (prevScrollPos > currentScrollPos) {
        document.getElementById("header").style.top = "0";
    } else {
        document.getElementById("header").style.top = "-70px";
    }
    prevScrollPos = currentScrollPos;
}

const contenedor = document.querySelector(".carrusel-contenedor");
const items = document.querySelectorAll(".carrusel-item");
const prevBtn = document.querySelector(".carrusel-btn.prev");
const nextBtn = document.querySelector(".carrusel-btn.next");

let index = 0;

function showSlide(i) {
  if (i >= items.length) index = 0;
  if (i < 0) index = items.length - 1;
  contenedor.style.transform = `translateX(-${index * 100}%)`;
}

prevBtn.addEventListener('click', () => {
  index--;
  showSlide(index);
});

nextBtn.addEventListener('click', () => {
  index++;
  showSlide(index);
});

// Auto-cambio cada 5 segundos
setInterval(() => {
  index++;
  showSlide(index);
}, 5000);
