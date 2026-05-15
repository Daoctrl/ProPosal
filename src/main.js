const productImages = Array.from(document.querySelectorAll(".product-image"));
const productStage = document.querySelector(".product-stage");
let activeImageIndex = 0;
let productRotationTimer;

if (productImages.length > 1) {
  const rotateProductImage = () => {
    productImages[activeImageIndex].classList.remove("is-active");
    activeImageIndex = (activeImageIndex + 1) % productImages.length;
    productImages[activeImageIndex].classList.add("is-active");
  };

  const startProductRotation = () => {
    stopProductRotation();
    productRotationTimer = window.setInterval(rotateProductImage, 4000);
  };

  const stopProductRotation = () => {
    window.clearInterval(productRotationTimer);
  };

  startProductRotation();

  productStage?.addEventListener("mouseenter", stopProductRotation);
  productStage?.addEventListener("mouseleave", startProductRotation);
}
