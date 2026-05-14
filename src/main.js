const productImages = Array.from(document.querySelectorAll(".product-image"));
let activeImageIndex = 0;

if (productImages.length > 1) {
  window.setInterval(() => {
    productImages[activeImageIndex].classList.remove("is-active");
    activeImageIndex = (activeImageIndex + 1) % productImages.length;
    productImages[activeImageIndex].classList.add("is-active");
  }, 4000);
}
