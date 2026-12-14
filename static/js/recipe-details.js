let detailsContainer = document.getElementById("recipe-details");
let recipeId = new URLSearchParams(window.location.search).get("id") || "1";

function getFavorites() {
    return JSON.parse(localStorage.getItem("favorites")) || [];
}

function toggleFavorite(id) {
    let recipeId = String(id);
    let favorites = getFavorites();
    let isFavorite = favorites.includes(recipeId);
    let nextFavorites = isFavorite
        ? favorites.filter(favoriteId => favoriteId !== recipeId)
        : [...favorites, recipeId];

    localStorage.setItem("favorites", JSON.stringify(nextFavorites));
    return !isFavorite;
}

function getNutritionValues(recipe) {
    let calories = recipe.caloriesPerServing;

    return {
        calories,
        protein: calories * 0.3 / 4,
        carbohydrates: calories * 0.5 / 4,
        fat: calories * 0.2 / 9
    };
}

function getFixedQuantity(index) {
    let quantities = [2, 1, 1, 2, 1, 1];
    return quantities[index % quantities.length];
}

function formatQuantity(quantity) {
    return Number(quantity.toFixed(2));
}

function updateIngredientQuantities(recipe, servings) {
    let ingredientNames = document.querySelectorAll("[data-ingredient-index]");

    ingredientNames.forEach(name => {
        let index = Number(name.dataset.ingredientIndex);
        let quantity = getFixedQuantity(index) * servings;
        name.textContent = formatQuantity(quantity) + " × " + recipe.ingredients[index];
    });
}

function renderRecipe(recipe) {
    let ingredientsHtml = "";
    let instructionsHtml = "";
    let servings = recipe.servings;
    let nutrition = getNutritionValues(recipe);
    let calories = nutrition.calories;
    let category = recipe.mealType[0];
    let protein = Math.round(nutrition.protein);
    let carbohydrates = Math.round(nutrition.carbohydrates);
    let fat = Math.round(nutrition.fat);
    let favorite = getFavorites().includes(String(recipe.id));

    for (let i = 0; i < recipe.ingredients.length; i++) {
        ingredientsHtml += `
            <li>
                <label>
                    <input type="checkbox">
                    <span data-ingredient-index="${i}">
                        ${getFixedQuantity(i)} × ${recipe.ingredients[i]}
                    </span>
                </label>
            </li>
        `;
    }

    for (let i = 0; i < recipe.instructions.length; i++) {
        instructionsHtml += `<li>${recipe.instructions[i]}</li>`;
    }

    detailsContainer.innerHTML = `
        <article class="recipe-details">
            <div class="recipe-top-actions">
                <a class="recipe-action-button recipe-back-link" href="recipes.html">
                    Back to Recipes
                </a>
            </div>

            <section class="recipe-hero">
                <div class="image-gallery">
                    <img class="gallery-image" src="${recipe.image}" alt="${recipe.name}">
                </div>
                <div class="recipe-heading">
                    <p class="recipe-category">${category}</p>
                    <h1>${recipe.name}</h1>
                    <p class="recipe-description">
                        ${recipe.name} is a ${recipe.cuisine} ${category.toLowerCase()} recipe.
                        It is made with ${recipe.ingredients[0]}, ${recipe.ingredients[1]},
                        and ${recipe.ingredients[2]}.
                    </p>
                </div>
                <dl class="recipe-info">
                    <div><dt>Preparation</dt><dd>${recipe.prepTimeMinutes} min</dd></div>
                    <div><dt>Cooking</dt><dd>${recipe.cookTimeMinutes} min</dd></div>
                    <div><dt>Servings</dt><dd>${servings}</dd></div>
                    <div><dt>Cuisine</dt><dd>${recipe.cuisine}</dd></div>
                </dl>
                <button id="favorite-button" class="recipe-action-button favorite-button" type="button"
                        aria-pressed="${favorite}">
                    ${favorite ? "Added to Favorites" : "Add to Favorites"}
                </button>
            </section>

            <section class="recipe-section">
                <h2>Ingredients</h2>
                <ul class="ingredient-list">
                    ${ingredientsHtml}
                </ul>
            </section>

            <section class="recipe-section">
                <h2>Cooking Instructions</h2>
                <ol class="instruction-list">
                    ${instructionsHtml}
                </ol>
            </section>

            <section class="recipe-section">
                <h2>Nutrition Information</h2>
                <dl class="nutrition-grid">
                    <div class="nutrition-item"><dt>Total calories</dt><dd>${calories} kcal</dd></div>
                    <div class="nutrition-item"><dt>Protein</dt><dd>${protein} g</dd></div>
                    <div class="nutrition-item"><dt>Carbohydrates</dt><dd>${carbohydrates} g</dd></div>
                    <div class="nutrition-item"><dt>Fat</dt><dd>${fat} g</dd></div>
                </dl>
                <p class="nutrition-note">Nutrition values are estimates based on calories per serving.</p>
                <div class="nutrition-calculator">
                    <label for="servings-select">Number of servings</label>
                    <select id="servings-select">
                        <option value="1" selected>1 serving</option>
                        <option value="2">2 servings</option>
                        <option value="3">3 servings</option>
                        <option value="4">4 servings</option>
                        <option value="5">5 servings</option>
                    </select>
                    <button id="calculate-nutrition-button" class="recipe-action-button" type="button">
                        Calculate Nutrition
                    </button>
                    <p id="nutrition-status" class="nutrition-status" role="status" aria-live="polite"></p>
                </div>
            </section>
        </article>
    `;
}

function calculateNutrition(recipe) {
    let servings = Number(document.getElementById("servings-select").value);
    let nutritionGrid = document.querySelector(".nutrition-grid");
    let status = document.getElementById("nutrition-status");
    let nutrition = getNutritionValues(recipe);
    updateIngredientQuantities(recipe, servings);

    nutritionGrid.innerHTML = `
        <div class="nutrition-item"><dt>Total calories</dt><dd>${Math.round(nutrition.calories * servings)} kcal</dd></div>
        <div class="nutrition-item"><dt>Total protein</dt><dd>${Math.round(nutrition.protein * servings)} g</dd></div>
        <div class="nutrition-item"><dt>Total carbohydrates</dt><dd>${Math.round(nutrition.carbohydrates * servings)} g</dd></div>
        <div class="nutrition-item"><dt>Total fat</dt><dd>${Math.round(nutrition.fat * servings)} g</dd></div>
    `;
    status.textContent = "Nutrition calculated for " + servings + " servings.";
}

function attachRecipeActions(recipe) {
    let favoriteButton = document.getElementById("favorite-button");
    let calculateButton = document.getElementById("calculate-nutrition-button");
    let servingsSelect = document.getElementById("servings-select");
    let ingredientCheckboxes = document.querySelectorAll(".ingredient-list input");

    favoriteButton.addEventListener("click", () => {
        let isFavorite = toggleFavorite(recipe.id);
        favoriteButton.textContent = isFavorite ? "Added to Favorites" : "Add to Favorites";
        favoriteButton.setAttribute("aria-pressed", isFavorite);
    });

    calculateButton.addEventListener("click", () => calculateNutrition(recipe));

    updateIngredientQuantities(recipe, Number(servingsSelect.value));

    ingredientCheckboxes.forEach(checkbox => {
        checkbox.addEventListener("change", () => {
            let ingredientName = checkbox.nextElementSibling;

            if (checkbox.checked) {
                ingredientName.classList.add("is-checked");
            } else {
                ingredientName.classList.remove("is-checked");
            }
        });
    });
}

async function loadRecipe() {
    if (!recipeId) {
        detailsContainer.innerHTML =
            '<p class="error-state">No recipe was selected. Return to Recipes and choose a recipe.</p>';
        return;
    }

    let response = await fetch("https://dummyjson.com/recipes/" + recipeId);
    let recipe = await response.json();

    document.title = recipe.name + " | Recipe Explorer";
    renderRecipe(recipe);
    attachRecipeActions(recipe);
}

loadRecipe();
