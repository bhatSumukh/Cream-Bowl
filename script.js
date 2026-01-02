const burgerMenu = document.querySelector('.burgers');
const pastaMenu = document.querySelector('.pasta');
const iceCreamMenu = document.querySelector('.ice-cream');

const burgerBtn = document.getElementById('burger');
const pastaBtn = document.getElementById('pasta');
const iceCreamBtn = document.getElementById('ice-cream');

burgerBtn.addEventListener('click', () => {
    burgerMenu.style.display = "flex";
    pastaMenu.style.display = "none";
    iceCreamMenu.style.display = "none";
});

pastaBtn.addEventListener('click', () => {
    burgerMenu.style.display = "none";
    pastaMenu.style.display = "flex";
    iceCreamMenu.style.display = "none";
});

iceCreamBtn.addEventListener('click', () => {
    burgerMenu.style.display = "none";
    pastaMenu.style.display = "none";
    iceCreamMenu.style.display = "flex";
});
