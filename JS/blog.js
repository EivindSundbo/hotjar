const blogPost = document.querySelector(".blog-post");
const title = document.querySelector("title");
const breadCrumbs = document.querySelector(".breadcrumbs");

const queryString = document.location.search;
const params = new URLSearchParams(queryString);
const id = Number(params.get("id"));

const url = "data/oppskrifter.json";

async function getRecipe() {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Could not load recipes");
    }

    const recipes = await response.json();
    const recipe = recipes.find((item) => item.id === id);

    if (!recipe) {
      blogPost.innerHTML = "<p>Cannot find this recipe.</p>";
      return;
    }

    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.content = recipe.metadescription;
    }

    breadCrumbs.innerHTML = `
      <ul class="breadcrumbs">
        <li><span><a href="index.html">Home</a></span></li>
        <li><span><a href="list.html">List of posts</a></span></li>
        <li><span><a href="#" class="current-crumb">${recipe.heading}</a></span></li>
      </ul>`;

    blogPost.innerHTML = `
      <div class="blog-post-item">
        <div class="main-content">
          <img class="image" src="${recipe.image}" alt="Picture of ${recipe.heading}" />
          <div class="post-text-content">
            <h1>${recipe.heading}</h1>
            <h2>${recipe.description}</h2>
            <p class="post-paragraph">${recipe.paragraph}</p>
          </div>
        </div>
      </div>
      <div class="shoppinglist">
        <h3>Shoppinglist</h3>
        <p>${recipe.shoppinglist}</p>
      </div>
      <div class="buttons">
        <div class="button">
          <div>
            <a href="list.html"><span>Back to posts</span></a>
          </div>
        </div>
        <div class="button ghost-button">
          <div>
            <a href="contact.html"><span>Contact me</span></a>
          </div>
        </div>
      </div>
      <div class="quote">
        <p>${recipe.quote}</p>
      </div>
      <div id="myModal" class="modal">
        <img class="modal-content" id="img" src="${recipe.image}" alt="Picture of ${recipe.heading}">
      </div>`;

    title.innerHTML = `Food For Thought | ${recipe.heading}`;

    const modal = document.getElementById("myModal");
    const img = document.querySelector(".image");
    const modalImg = document.getElementById("img");

    img.onclick = function () {
      modal.style.display = "block";
      modalImg.src = this.src;
    };

    window.addEventListener("click", function (event) {
      if (event.target === modal) {
        modal.style.display = "none";
      }
    });
  } catch (error) {
    console.log(error);
    blogPost.innerHTML = "<p>Could not load recipe. Please try again later.</p>";
  }
}

getRecipe();
