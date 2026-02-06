// Open & Close Cart

const cart = document.querySelector(".cart");
const cartIcon = document.querySelector(".icon-cart");
const closeIcon = document.querySelector('.close-cart')

const openCart = function () {
  cart.classList.add("active");
};

const closeCart = function () {
  cart.classList.remove("active");
};

cartIcon.addEventListener("click", openCart);
closeIcon.addEventListener("click", closeCart);
