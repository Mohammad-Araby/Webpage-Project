let randomMealButton = document.getElementById("random-meal-btn");
let randomRecipeCards = document.getElementById("random-recipes-cards");
let recipeOfDayCard = document.getElementById("recipe-of-day-card");

let allRecipes = [];

async function getRecipes() {
    if (allRecipes.length === 0) {
        let response = await fetch("https://dummyjson.com/recipes?limit=0");
        if (!response.ok) {
            throw new Error("Request failed with status " + response.status);
        }
        let result = await response.json();
        allRecipes = result.recipes;
    }
    return allRecipes;
}

function shortDescription(recipe) {
    return recipe.description || (recipe.instructions && recipe.instructions[0]) || "";
}

async function openRandomRecipe() {
    try {
        let recipes = await getRecipes();
        let randomIndex = Math.floor(Math.random() * recipes.length);

        window.location.href = "recipe-details.html?id=" + recipes[randomIndex].id;
    } catch (error) {
        console.error(error);
    }
}

async function loadFeaturedRecipes() {
    try {
        let recipes = await getRecipes();
        let day = new Date().getDate();
        let recipeIndex = day % recipes.length;
        let previousIndex = (recipeIndex - 1 + recipes.length) % recipes.length;
        let nextIndex = (recipeIndex + 1) % recipes.length;
        let recipeOfDay = recipes[recipeIndex];
        let featuredRecipes = [
            recipes[nextIndex],
            recipes[previousIndex],
            recipeOfDay
        ];

        randomRecipeCards.innerHTML = featuredRecipes.map(createRecipeCard).join("");
        recipeOfDayCard.innerHTML = createRecipeOfDayCard(recipeOfDay);
    } catch (error) {
        let message = '<p class="empty-state" role="alert">Recipes could not be loaded. Please try again.</p>';
        randomRecipeCards.innerHTML = message;
        recipeOfDayCard.innerHTML = message;
        console.error(error);
    }
}

function createRecipeOfDayCard(recipe) {
    let category = recipe.mealType ? recipe.mealType[0] : "Recipe";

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
    let category = recipe.mealType ? recipe.mealType[0] : "";

    return `
        <div class="card">
            <img src="${recipe.image}" alt="${recipe.name}" class="card-img">
            <p class="card-title">${recipe.name}</p>
            <p class="card-category">${category}</p>
            <p class="card-description">${shortDescription(recipe)}</p>
            <p class="card-calories">${recipe.caloriesPerServing} cal</p>
            <div class="card-actions">
                <a class="card-button" href="recipe-details.html?id=${recipe.id}" aria-label="View details for ${recipe.name}">View Details</a>
            </div>
        </div>
    `;
}

randomMealButton.addEventListener("click", openRandomRecipe);
loadFeaturedRecipes();