let randomMealButton = document.getElementById("random-meal-btn");
let randomRecipeCards = document.getElementById("random-recipes-cards");
let recipeOfDayCard = document.getElementById("recipe-of-day-card");

function shortDescription(recipe) {
    return recipe.description || (recipe.instructions && recipe.instructions[0]) || "";
}

async function openRandomRecipe() {
    let response = await fetch("https://dummyjson.com/recipes");
    let result = await response.json();
    let randomIndex = Math.floor(Math.random() * result.recipes.length);

    window.location.href = "recipe-details.html?id=" + result.recipes[randomIndex].id;
}

async function loadRandomRecipes() {
    let response = await fetch("https://dummyjson.com/recipes");
    let result = await response.json();
    let selectedIndexes = new Set();

    while (selectedIndexes.size < 3) {
        selectedIndexes.add(Math.floor(Math.random() * result.recipes.length));
    }

    let featuredRecipes = Array.from(selectedIndexes, index => result.recipes[index]);
    let recipeOfDay = featuredRecipes[
        Math.floor(Math.random() * featuredRecipes.length)
    ];

    randomRecipeCards.innerHTML = featuredRecipes.map(createRecipeCard).join("");
    recipeOfDayCard.innerHTML = createRecipeOfDayCard(recipeOfDay);
}

function createRecipeOfDayCard(recipe) {
    let ingredients = recipe.ingredients.slice(0, 4).join(", ");

    return `
        <div class="card recipe-of-day-card">
            <img src="${recipe.image}" alt="${recipe.name}" class="card-img">
            <div class="recipe-of-day-content">
                <p class="card-category">${recipe.mealType[0]}</p>
                <p class="card-title">${recipe.name}</p>
                <p class="card-description">${shortDescription(recipe)}</p>
                <div class="recipe-facts">
                    <span><strong>${recipe.prepTimeMinutes}</strong> min prep</span>
                    <span><strong>${recipe.caloriesPerServing}</strong> cal</span>
                    <span><strong>${recipe.ingredients.length}</strong> ingredients</span>
                </div>
                <p class="ingredient-preview">
                    <strong>Ingredients:</strong> ${ingredients}
                </p>
                <div class="card-actions">
                    <a class="card-button" href="recipe-details.html?id=${recipe.id}">
                        View Details
                    </a>
                </div>
            </div>
        </div>
    `;
}

function createRecipeCard(recipe) {
    let category = recipe.mealType[0];

    return `
        <div class="card">
            <img src="${recipe.image}" alt="${recipe.name}" class="card-img">
            <p class="card-title">${recipe.name}</p>
            <p class="card-category">${category}</p>
            <p class="card-description">${shortDescription(recipe)}</p>
            <p class="card-calories">${recipe.caloriesPerServing} cal</p>
            <div class="card-actions">
                <a class="card-button" href="recipe-details.html?id=${recipe.id}">
                    View Details
                </a>
            </div>
        </div>
    `;
}

randomMealButton.addEventListener("click", openRandomRecipe);
loadRandomRecipes();
