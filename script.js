const myCarouselElement = document.querySelector('#kfcHeroCarousel');

const carousel = new bootstrap.Carousel(myCarouselElement, {
  interval: 3000, 
  wrap: true,     
  touch: true    
});