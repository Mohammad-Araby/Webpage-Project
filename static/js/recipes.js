let cards_section = document.getElementById("cards-section");
let searchInput = document.getElementById("recipe-search");

function shortDescription(recipe) {
    let text = recipe.description || (recipe.instructions && recipe.instructions[0]) || "";
    return text;
}

async function fecthData() {
    let res = await fetch('https://dummyjson.com/recipes');
    let temp = await res.json();
    return temp.recipes
}

function addToFavorites(id) {
    let storage = JSON.parse(localStorage.getItem('favorites')) || [];

    storage.push(id);

    localStorage.setItem('favorites', JSON.stringify(storage));
}

function removeFromFavorites(id) {
    let storage = JSON.parse(localStorage.getItem('favorites')) || [];

    storage = storage.filter(temp => temp !== id);

    localStorage.setItem('favorites', JSON.stringify(storage));
}

let data = (await fecthData()).slice(0, 30);

function recipeMatchesSearch(recipe, query) {
    return recipe.name.toLowerCase().includes(query.toLowerCase());
}

function renderRecipes(recipes) {
    let html = "";

    for (let recipe of recipes) {
        html += `
        <div class="card">
            <img src="${recipe.image}" alt="" class="card-img">
            <p class="card-title">${recipe.name}</p>
            <p class="card-category">${recipe.mealType && recipe.mealType[0]}</p>
            <p class="card-description">${shortDescription(recipe)}</p>
            <p class="card-calories">${recipe.caloriesPerServing} cal</p>
            <div class="card-actions">
            <button class="card-button">View Details</button>
            <button class="favorite-button" type="button" data-id="${recipe.id}" id="">Save</button>
            </div>
        </div>
    `;
    }

    cards_section.innerHTML = html || '<p class="empty-state" role="status">No recipes found.</p>';
}

renderRecipes(data);

searchInput.addEventListener("input", (event) => {
    let query = event.target.value.trim();
    let filteredRecipes = query ? data.filter(recipe => recipeMatchesSearch(recipe, query)) : data;

    renderRecipes(filteredRecipes);
});

document.getElementById('cards-section').addEventListener('click', (event) => {
    const button = event.target.closest('.favorite-button');
    if (!button) return;

    if (button.textContent == 'Save') {
        button.textContent = 'Added';
        addToFavorites(button.dataset.id);
        button.classList.add("is-favorite");
    }
    else {
        button.textContent = 'Save';
        removeFromFavorites(button.dataset.id);
        button.classList.remove("is-favorite");
    }
  });