/* =========================
   STICKY HEADER
========================= */

const header = document.querySelector('.header');

let lastScroll = 0;

window.addEventListener('scroll', () => {

    let currentScroll = window.pageYOffset;

    
    // Add sticky background
    if(currentScroll > 100){
        header.classList.add('sticky');
    }
    else{
        header.classList.remove('sticky');
    }


    // Hide while scrolling down
    if(currentScroll > lastScroll && currentScroll > 100){
        header.classList.add('hidden');
    }
    else{
        header.classList.remove('hidden');
    }

    lastScroll = currentScroll;
});



/* =========================
   CAROUSEL
========================= */

const track = document.querySelector('.carousel-track');

const nextBtn = document.querySelector('.next');
const prevBtn = document.querySelector('.prev');

const slides = document.querySelectorAll('.carousel-item');

let currentIndex = 0;



/* =========================
   NEXT BUTTON
========================= */

nextBtn.addEventListener('click', () => {

    currentIndex++;

    if(currentIndex >= slides.length){
        currentIndex = 0;
    }

    updateCarousel();
});



/* =========================
   PREVIOUS BUTTON
========================= */

prevBtn.addEventListener('click', () => {

    currentIndex--;

    if(currentIndex < 0){
        currentIndex = slides.length - 1;
    }

    updateCarousel();
});



/* =========================
   UPDATE CAROUSEL
========================= */

function updateCarousel(){

    track.style.transform =
    `translateX(-${currentIndex * 100}%)`;
}



/* =========================
   AUTO SLIDE
========================= */

setInterval(() => {

    currentIndex++;

    if(currentIndex >= slides.length){
        currentIndex = 0;
    }

    updateCarousel();

}, 3000);