let nutritionGrid = document.getElementById("nutrition-grid");
let reloadRecipesButton = document.getElementById("reload-recipes-button");

function createNutritionCard(recipe) {
    let card = document.createElement("article");
    let image = document.createElement("img");
    let content = document.createElement("div");
    let heading = document.createElement("h3");
    let calories = document.createElement("p");
    let ingredientLabel = document.createElement("p");
    let ingredientList = document.createElement("ul");

    card.className = "nutrition-card";
    image.src = recipe.image;
    image.alt = recipe.name;
    image.loading = "lazy";

    content.className = "nutrition-card-content";
    heading.textContent = recipe.name;
    calories.className = "calorie-value";
    calories.textContent = recipe.caloriesPerServing + " kcal per serving";
    ingredientLabel.className = "ingredient-label";
    ingredientLabel.textContent = "Ingredients";

    let ingredients = recipe.ingredients.slice(0, 5);
    for (let ingredient of ingredients) {
        let item = document.createElement("li");
        item.textContent = ingredient;
        ingredientList.appendChild(item);
    }

    ingredientList.className = "ingredient-list";
    content.append(heading, calories, ingredientLabel, ingredientList);
    card.append(image, content);

    return card;
}

async function fetchNutritionData() {
    let response = await fetch("https://dummyjson.com/recipes?limit=0");

    if (!response.ok) {
        throw new Error("The nutrition API returned status " + response.status);
    }

    let result = await response.json();
    let recipes = result.recipes.filter(recipe =>
        recipe.name
        && recipe.image
        && Number.isFinite(recipe.caloriesPerServing)
        && Array.isArray(recipe.ingredients)
    );

    if (recipes.length < 6) {
        throw new Error("The recipe source did not return enough recipe data.");
    }

    return recipes;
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
    reloadRecipesButton.disabled = true;
    nutritionGrid.replaceChildren();

    try {
        let recipes = await fetchNutritionData();
        let randomRecipes = getRandomRecipes(recipes, 6);
        let fragment = document.createDocumentFragment();

        for (let recipe of randomRecipes) {
            fragment.appendChild(createNutritionCard(recipe));
        }

        nutritionGrid.appendChild(fragment);
    } catch (error) {
        let errorState = document.createElement("p");
        errorState.className = "error-state";
        errorState.textContent =
            "Nutrition data could not be loaded. Check your connection and try again.";
        nutritionGrid.appendChild(errorState);
        console.error(error);
    } finally {
        reloadRecipesButton.disabled = false;
    }
}

reloadRecipesButton.addEventListener("click", loadNutritionData);
loadNutritionData();