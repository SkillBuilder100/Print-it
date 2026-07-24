const slides = [
	{
		"image":"slide1.jpg",
		"tagLine":"Impressions tous formats <span>en boutique et en ligne</span>"
	},
	{
		"image":"slide2.jpg",
		"tagLine":"Tirages haute définition grand format <span>pour vos bureaux et events</span>"
	},
	{
		"image":"slide3.jpg",
		"tagLine":"Grand choix de couleurs <span>de CMJN aux pantones</span>"
	},
	{
		"image":"slide4.png",
		"tagLine":"Autocollants <span>avec découpe laser sur mesure</span>"
	}
]

const prevArrow = document.getElementById("prev-arrow");
const nextArrow = document.getElementById("next-arrow");
const bannerImg = document.querySelector(".banner-img");
const bannerText = document.querySelector("#banner p");
const dotsContainer = document.querySelector(".dots");

let currentIndex = 0;
const dotElements = [];

slides.forEach((_, index) => {
	const dot = document.createElement("div");
	dot.classList.add("dot");

	if (index === 0) {
		dot.classList.add("dot_selected");
	}

	dotsContainer.appendChild(dot);
	dotElements.push(dot);
});

function updateSlide() {
	const slide = slides[currentIndex];

	bannerImg.src = `./assets/images/slideshow/${slide.image}`;
	bannerText.innerHTML = slide.tagLine;

	dotElements.forEach((dot, index) => {
		dot.classList.toggle("dot_selected", index === currentIndex);
	});
}

prevArrow.addEventListener("click", () => {
	currentIndex = currentIndex - 1;

	if (currentIndex < 0) {
		currentIndex = slides.length - 1;
	}

	updateSlide();
});

nextArrow.addEventListener("click", () => {
	currentIndex = currentIndex + 1;

	if (currentIndex >= slides.length) {
		currentIndex = 0;
	}

	updateSlide();
});
