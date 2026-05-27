let slides = document.getElementsByClassName("slider_slide");
let navlinks = document.getElementsByClassName("slider_navlink");
let currentSlide = 0;

let slideone = document.getElementById("slideone");
let slidetwo = document.getElementById("slidetwo");
let slidethree = document.getElementById("slidethree");

const url = "data/oppskrifter.json";

function changeSlide(moveTo) {
  if (moveTo >= slides.length) {
    moveTo = 0;
  }

  if (moveTo < 0) {
    moveTo = slides.length - 1;
  }

  slides[currentSlide].classList.toggle("active");
  navlinks[currentSlide].classList.toggle("active");
  slides[moveTo].classList.toggle("active");
  navlinks[moveTo].classList.toggle("active");

  currentSlide = moveTo;
}

document.getElementById("arrow-next").addEventListener("click", () => {
  changeSlide(currentSlide + 1);
});

document.getElementById("arrow-prev").addEventListener("click", () => {
  changeSlide(currentSlide - 1);
});

document.getElementById("arrow-next-mobile").addEventListener("click", () => {
  changeSlide(currentSlide + 1);
});

document.getElementById("arrow-prev-mobile").addEventListener("click", () => {
  changeSlide(currentSlide - 1);
});

document.querySelectorAll(".slider_navlink").forEach((bullet, bulletIndex) => {
  bullet.addEventListener("click", () => {
    if (currentSlide !== bulletIndex) {
      changeSlide(bulletIndex);
    }
  });
});

async function createCarousel() {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Could not load recipes");
    }

    const recipes = await response.json();

    slideone.innerHTML = "";
    slidetwo.innerHTML = "";
    slidethree.innerHTML = "";

    addRecipesToSlide(slideone, recipes.slice(0, 3));
    addRecipesToSlide(slidetwo, recipes.slice(3, 6));
    addRecipesToSlide(slidethree, recipes.slice(6, 9));
  } catch (error) {
    console.log(error);
    slideone.innerHTML = "<p>Cannot find posts.</p>";
  }
}

function addRecipesToSlide(slide, recipes) {
  recipes.forEach((recipe) => {
    slide.innerHTML += `
      <a href="post.html?id=${recipe.id}">
        <div class="carousel-card-content">
          <img src="${recipe.image}" alt="Picture of ${recipe.heading}" />
          <h3 class="title-background">${recipe.heading}</h3>
        </div>
      </a>`;
  });
}

createCarousel();
