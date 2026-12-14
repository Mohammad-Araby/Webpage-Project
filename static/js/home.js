let randomMealButton = document.getElementById("random-meal-btn");
let randomRecipeCards = document.getElementById("random-recipes-cards");
let recipeOfDayCard = document.getElementById("recipe-of-day-card");

let allRecipes = [];

async function getRecipes() {
    if (allRecipes.length === 0) {
        let response = await fetch("https://dummyjson.com/recipes");
        let result = await response.json();
        allRecipes = result.recipes;
    }
    return allRecipes;
}

async function openRandomRecipe() {
    let recipes = await getRecipes();
    let randomIndex = Math.floor(Math.random() * recipes.length);
    window.location.href = "recipe-details.html?id=" + recipes[randomIndex].id;
}

async function loadRecipeOfDay() {
    let recipes = await getRecipes();
    let recipeIndex = new Date().getDate() % recipes.length;
    recipeOfDayCard.innerHTML = createRecipeOfDayCard(recipes[recipeIndex]);

    let previousIndex = (recipeIndex - 1 + recipes.length) % recipes.length;
    let nextIndex = (recipeIndex + 1) % recipes.length;
    let featuredRecipes = [
        recipes[previousIndex],
        recipes[recipeIndex],
        recipes[nextIndex]
    ];

    randomRecipeCards.innerHTML = featuredRecipes.map(createRecipeCard).join("");
}

function createRecipeOfDayCard(recipe) {
    let category = recipe.mealType[0];

    return `
        <div class="recipe-hero">
            <div class="image-gallery">
                <img class="gallery-image" src="${recipe.image}" alt="${recipe.name}">
            </div>
            <div class="recipe-heading">
                <p class="recipe-category">${category}</p>
                <h3>${recipe.name}</h3>
                <p class="recipe-description">
                    ${recipe.name} is a ${recipe.cuisine} ${category.toLowerCase()} recipe.
                    It is made with ${recipe.ingredients[0]}, ${recipe.ingredients[1]},
                    and ${recipe.ingredients[2]}.
                </p>
                <a class="recipe-action-button" href="recipe-details.html?id=${recipe.id}">View Details</a>
            </div>
            <dl class="recipe-info">
                <div><dt>Preparation</dt><dd>${recipe.prepTimeMinutes} min</dd></div>
                <div><dt>Cooking</dt><dd>${recipe.cookTimeMinutes} min</dd></div>
                <div><dt>Servings</dt><dd>${recipe.servings}</dd></div>
                <div><dt>Cuisine</dt><dd>${recipe.cuisine}</dd></div>
            </dl>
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
            <p class="card-description">${recipe.description || recipe.instructions[0]}</p>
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
loadRecipeOfDay();