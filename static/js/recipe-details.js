let detailsContainer = document.getElementById("recipe-details");
let recipeId = new URLSearchParams(window.location.search).get("id");

function renderRecipe(recipe) {
    let ingredientsHtml = "";
    let instructionsHtml = "";
    let servings = recipe.servings;
    let calories = recipe.caloriesPerServing;
    let category = recipe.mealType[0];
    let protein = Math.round(calories * 0.3 / 4);
    let carbohydrates = Math.round(calories * 0.5 / 4);
    let fat = Math.round(calories * 0.2 / 9);

    for (let i = 0; i < recipe.ingredients.length; i++) {
        ingredientsHtml += `
            <li>
                <label>
                    <input type="checkbox">
                    <span>${recipe.ingredients[i]}</span>
                </label>
            </li>
        `;
    }

    for (let i = 0; i < recipe.instructions.length; i++) {
        instructionsHtml += `<li>${recipe.instructions[i]}</li>`;
    }

    detailsContainer.innerHTML = `
        <article class="recipe-details">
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
                    <div class="nutrition-item"><dt>Total calories</dt><dd>${calories * servings} kcal</dd></div>
                    <div class="nutrition-item"><dt>Calories per serving</dt><dd>${calories} kcal</dd></div>
                    <div class="nutrition-item"><dt>Protein</dt><dd>${protein} g</dd></div>
                    <div class="nutrition-item"><dt>Carbohydrates</dt><dd>${carbohydrates} g</dd></div>
                    <div class="nutrition-item"><dt>Fat</dt><dd>${fat} g</dd></div>
                </dl>
                <p class="nutrition-note">Nutrition values are estimates based on calories per serving.</p>
            </section>
        </article>
    `;
}

async function loadRecipe() {
    if (!recipeId) {
        detailsContainer.innerHTML =
            '<p class="error-state">No recipe was selected. Return to Recipes and choose a recipe.</p>';
        return;
    }

    try {
        let response = await fetch("https://dummyjson.com/recipes/" + recipeId);
        let recipe = await response.json();

        document.title = recipe.name + " | Recipe Explorer";
        renderRecipe(recipe);
    } catch (error) {
        detailsContainer.innerHTML =
            '<p class="error-state">This recipe could not be loaded. Please try again.</p>';
    }
}

loadRecipe();
