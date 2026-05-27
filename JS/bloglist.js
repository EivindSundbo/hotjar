const url = "data/oppskrifter.json";
const postContainer = document.getElementById("post-list");
const morePosts = document.querySelector(".more-posts");

let recipes = [];
let showingAllPosts = false;

async function getRecipes() {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Could not load recipes");
    }

    recipes = await response.json();
    showRecipes(recipes.slice(0, 10));

    if (recipes.length <= 10) {
      morePosts.style.display = "none";
    }
  } catch (error) {
    console.log(error);
    postContainer.innerHTML = "<p>Cannot find posts.</p>";
  }
}

function showRecipes(recipeList) {
  postContainer.innerHTML = "";

  recipeList.forEach((recipe) => {
    postContainer.innerHTML += `
      <a href="post.html?id=${recipe.id}" class="post-container">
        <div class="card">
          <img src="${recipe.image}" alt="Picture of ${recipe.heading}" />
          <h3 class="card-title">${recipe.heading}</h3>
        </div>
      </a>`;
  });
}

morePosts.onclick = function () {
  showingAllPosts = true;
  showRecipes(recipes);
  morePosts.style.display = "none";
};

getRecipes();
