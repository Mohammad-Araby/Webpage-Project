let cards_section = document.getElementById("cards-section");
let searchInput = document.getElementById("recipe-search");
let categoryFilter = document.getElementById("category-filter");
let dietFilter = document.getElementById("diet-filter");
let prepTimeFilter = document.getElementById("prep-time-filter");
let caloriesFilter = document.getElementById("calories-filter");
let sortFilter = document.getElementById("sort-filter");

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

function recipeText(recipe) {
    return [
        recipe.name,
        recipe.cuisine,
        ...(recipe.ingredients || []),
        ...(recipe.tags || []),
        ...(recipe.mealType || [])
    ].join(" ").toLowerCase();
}

function isVegetarian(recipe) {
    let nonVegetarianIngredients = [
        "beef", "chicken", "pork", "bacon", "ham", "sausage", "lamb",
        "turkey", "duck", "veal", "mutton", "fish", "shrimp", "prawn",
        "salmon", "tuna", "crab", "lobster", "squid", "anchovy", "seafood"
    ];

    let ingredients = recipeText(recipe).split(/\W+/);
    return !nonVegetarianIngredients.some(item => ingredients.includes(item));
}

function isVegan(recipe) {
    let animalProducts = [
        "milk", "cream", "butter", "cheese", "yogurt", "egg",
        "honey", "gelatin", "whey"
    ];

    let ingredients = recipeText(recipe).split(/\W+/);
    return isVegetarian(recipe)
        && !animalProducts.some(item => ingredients.includes(item));
}

function matchesCategory(recipe, category) {
    if (!category) return true;
    if (category === "vegetarian") return isVegetarian(recipe);

    let text = recipeText(recipe).split(/\W+/);
    let categoryTerms = {
        beef: ["beef"],
        chicken: ["chicken"],
        seafood: ["fish", "shrimp", "prawn", "salmon", "tuna", "crab", "lobster", "squid", "anchovy", "seafood"],
        dessert: ["dessert"]
    };

    return categoryTerms[category].some(term => text.includes(term));
}

function matchesDiet(recipe, diet) {
    if (!diet) return true;
    if (diet === "vegan") return isVegan(recipe);
    return isVegetarian(recipe);
}

function hasMaximum(recipe, field, maximum) {
    if (!maximum) return true;

    let value = Number(recipe[field]);
    return Number.isFinite(value) && value <= Number(maximum);
}

function sortRecipes(recipes, sort) {
    if (!sort) return recipes;

    let [field, direction] = sort.split("-");
    let multiplier = direction === "desc" ? -1 : 1;

    return recipes.sort((first, second) => {
        if (field === "name") {
            return first.name.localeCompare(second.name) * multiplier;
        }

        let firstValue = Number(first[field === "prep" ? "prepTimeMinutes" : "caloriesPerServing"]);
        let secondValue = Number(second[field === "prep" ? "prepTimeMinutes" : "caloriesPerServing"]);
        let firstIsAvailable = Number.isFinite(firstValue);
        let secondIsAvailable = Number.isFinite(secondValue);

        if (!firstIsAvailable) return 1;
        if (!secondIsAvailable) return -1;
        return (firstValue - secondValue) * multiplier;
    });
}

function applyFiltersAndSort() {
    let query = searchInput.value.trim();
    let category = categoryFilter.value;
    let diet = dietFilter.value;
    let maximumPrepTime = prepTimeFilter.value;
    let maximumCalories = caloriesFilter.value;

    let filteredRecipes = data.filter(recipe =>
        (!query || recipeMatchesSearch(recipe, query))
        && matchesCategory(recipe, category)
        && matchesDiet(recipe, diet)
        && hasMaximum(recipe, "prepTimeMinutes", maximumPrepTime)
        && hasMaximum(recipe, "caloriesPerServing", maximumCalories)
    );

    renderRecipes(sortRecipes(filteredRecipes, sortFilter.value));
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

applyFiltersAndSort();

searchInput.addEventListener("input", applyFiltersAndSort);
categoryFilter.addEventListener("change", applyFiltersAndSort);
dietFilter.addEventListener("change", applyFiltersAndSort);
prepTimeFilter.addEventListener("input", applyFiltersAndSort);
caloriesFilter.addEventListener("input", applyFiltersAndSort);
sortFilter.addEventListener("change", applyFiltersAndSort);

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