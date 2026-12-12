// Carousel: click the picture to see the next one (week 12)
const images = [
  { src: 'images/workspace-1.jpg', alt: 'Developer desk with laptop and monitors', position: '50% 70%' },
  { src: 'images/workspace-2.jpg', alt: 'Laptop and monitor with code, city view from a window', position: '50% 60%' }
];

const targetImage = document.querySelector('.carousel__img');
const carousel = document.querySelector('.carousel');
let i = 0;

carousel.addEventListener('click', () => {
  // fade out, swap the picture, fade in
  targetImage.style.opacity = '0';

  setTimeout(() => {
    i++;
    if (i === images.length) {
      i = 0;
    }

    targetImage.src = images[i].src;
    targetImage.alt = images[i].alt;
    targetImage.style.objectPosition = images[i].position;
    targetImage.style.opacity = '1';
  }, 300);
});
