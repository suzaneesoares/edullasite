const carouselTrack = document.getElementById('carousel-track');
const carouselSlides = Array.from(document.querySelectorAll('.carousel-slide'));
const slideCount = carouselSlides.length;

const firstClone = carouselSlides[0].cloneNode(true);
const lastClone = carouselSlides[slideCount - 1].cloneNode(true);
firstClone.dataset.clone = 'first';
lastClone.dataset.clone = 'last';
carouselTrack.appendChild(firstClone);
carouselTrack.insertBefore(lastClone, carouselTrack.firstChild);

let carouselIndex = 1;
const slideCountWithClones = slideCount + 2;

function updateCarousel(animate = true) {
    carouselTrack.style.transition = animate ? 'transform 0.7s ease-in-out' : 'none';
    carouselTrack.style.transform = `translateX(-${carouselIndex * 100}%)`;
}

carouselTrack.addEventListener('transitionend', () => {
    const slides = carouselTrack.querySelectorAll('.carousel-slide');
    const currentSlide = slides[carouselIndex];

    if (currentSlide.dataset.clone === 'first') {
        carouselIndex = 1;
        updateCarousel(false);
    } else if (currentSlide.dataset.clone === 'last') {
        carouselIndex = slideCount;
        updateCarousel(false);
    }
});

setInterval(() => {
    carouselIndex += 1;
    updateCarousel();
    if (carouselIndex >= slideCountWithClones) {
        carouselIndex = 1;
    }
}, 3500);

updateCarousel(false);

document.getElementById('btn-cadastro').addEventListener('click', function() {
    alert('Redirecionando para a página de cadastro da Edulla...');
});

