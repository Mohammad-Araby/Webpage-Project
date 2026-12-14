let nutritionGrid = document.getElementById("nutrition-grid");
let reloadRecipesButton = document.getElementById("reload-recipes-button");

function createNutritionCard(recipe) {
    let ingredients = recipe.ingredients.slice(0, 5).map(ingredient =>
        "<li>" + ingredient + "</li>"
    ).join("");

    return `
        <article class="nutrition-card">
            <img src="${recipe.image}" alt="${recipe.name}" loading="lazy">
            <div class="nutrition-card-content">
                <h3>${recipe.name}</h3>
                <p class="calorie-value">${recipe.caloriesPerServing} kcal per serving</p>
                <p class="ingredient-label">Ingredients</p>
                <ul class="ingredient-list">${ingredients}</ul>
            </div>
        </article>
    `;
}

function getRandomRecipes(recipes, count) {
    let selectedIndexes = new Set();

    while (selectedIndexes.size < count) {
        let randomIndex = Math.floor(Math.random() * recipes.length);
        selectedIndexes.add(randomIndex);
    }

    return Array.from(selectedIndexes, index => recipes[index]);
}

async function loadNutritionData() {
    let response = await fetch("https://dummyjson.com/recipes");
    let result = await response.json();
    let randomRecipes = getRandomRecipes(result.recipes, 6);

    nutritionGrid.innerHTML = randomRecipes.map(createNutritionCard).join("");
}

reloadRecipesButton.addEventListener("click", loadNutritionData);
loadNutritionData();