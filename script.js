
const techSlides = document.querySelectorAll('.tech-slideshow img'); 
let techCurrent = 0; 


techSlides[techCurrent].classList.add('active');

setInterval(() => {

  techSlides[techCurrent].classList.remove('active');

 
  techCurrent = (techCurrent + 1) % techSlides.length;

 
  techSlides[techCurrent].classList.add('active');
}, 3000); 





  let productIndex = 0;
  const productImgs = document.querySelectorAll(".hproduct-slider img");

  function changeProduct() {
    productImgs[productIndex].classList.remove("show");
    productIndex = (productIndex + 1) % productImgs.length;
    productImgs[productIndex].classList.add("show");
  }

  setInterval(changeProduct, 2000); 
