let cardsSection = document.getElementById("cards-section");
let searchInput = document.getElementById("recipe-search");
let categoryFilter = document.getElementById("category-filter");
let dietFilter = document.getElementById("diet-filter");
let prepTimeFilter = document.getElementById("prep-time-filter");
let caloriesFilter = document.getElementById("calories-filter");
let sortFilter = document.getElementById("sort-filter");

let allRecipes = [];

async function fetchRecipes() {
    let response = await fetch("https://dummyjson.com/recipes");
    if (!response.ok) {
        throw new Error("Request failed with status " + response.status);
    }
    let result = await response.json();
    return result.recipes.slice(0, 30);
}

function getFavorites() {
    return JSON.parse(localStorage.getItem("favorites")) || [];
}

function addToFavorites(id) {
    let favorites = getFavorites();

    if (!favorites.includes(id)) {
        favorites.push(id);
        localStorage.setItem("favorites", JSON.stringify(favorites));
    }
}

function removeFromFavorites(id) {
    let favorites = getFavorites().filter(savedId => savedId !== id);
    localStorage.setItem("favorites", JSON.stringify(favorites));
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

function containsAny(text, words) {
    return words.some(word => new RegExp("\\b" + word + "s?\\b").test(text));
}

let meatAndFish = [
    "beef", "chicken", "pork", "bacon", "ham", "sausage", "lamb",
    "turkey", "duck", "veal", "mutton", "fish", "shrimp", "prawn",
    "salmon", "tuna", "crab", "lobster", "squid", "anchovy", "anchovies", "seafood"
];

let animalProducts = [
    "milk", "cream", "butter", "cheese", "yogurt", "egg",
    "honey", "gelatin", "whey"
];

function isVegetarian(recipe) {
    return !containsAny(recipeText(recipe), meatAndFish);
}

function isVegan(recipe) {
    return isVegetarian(recipe) && !containsAny(recipeText(recipe), animalProducts);
}

function matchesSearch(recipe, query) {
    return recipe.name.toLowerCase().includes(query.toLowerCase());
}

function matchesCategory(recipe, category) {
    if (!category) return true; // "All categories"
    if (category === "vegetarian") return isVegetarian(recipe);

    let categoryWords = {
        beef: ["beef"],
        chicken: ["chicken"],
        seafood: ["fish", "shrimp", "prawn", "salmon", "tuna", "crab", "lobster", "squid", "anchovy", "anchovies", "seafood"],
        dessert: ["dessert"]
    };

    return containsAny(recipeText(recipe), categoryWords[category]);
}

function matchesDiet(recipe, diet) {
    if (!diet) return true; // "Any diet"
    if (diet === "vegan") return isVegan(recipe);
    return isVegetarian(recipe);
}

function isWithinMaximum(recipe, field, maximum) {
    if (!maximum) return true;

    let value = Number(recipe[field]);
    return Number.isFinite(value) && value <= Number(maximum);
}

function sortRecipes(recipes, sortValue) {
    if (!sortValue) return recipes;

    let [field, direction] = sortValue.split("-");
    let multiplier = direction === "desc" ? -1 : 1;

    let numberFields = {
        calories: "caloriesPerServing",
        prep: "prepTimeMinutes"
    };

    return [...recipes].sort((first, second) => {
        if (field === "name") {
            return first.name.localeCompare(second.name) * multiplier;
        }

        let firstValue = Number(first[numberFields[field]]);
        let secondValue = Number(second[numberFields[field]]);

        if (!Number.isFinite(firstValue)) return 1;
        if (!Number.isFinite(secondValue)) return -1;

        return (firstValue - secondValue) * multiplier;
    });
}

function shortDescription(recipe) {
    return recipe.description || (recipe.instructions && recipe.instructions[0]) || "";
}

function renderRecipes(recipes) {
    let favorites = getFavorites();
    let html = "";

    for (let recipe of recipes) {
        let isFavorite = favorites.includes(String(recipe.id));
        let category = recipe.mealType ? recipe.mealType[0] : "";

        html += `
        <div class="card">
            <img src="${recipe.image}" alt="${recipe.name}" class="card-img">
            <p class="card-title">${recipe.name}</p>
            <p class="card-category">${category}</p>
            <p class="card-description">${shortDescription(recipe)}</p>
            <p class="card-calories">${recipe.caloriesPerServing} cal</p>
            <div class="card-actions">
                <a class="card-button" href="recipe-details.html?id=${recipe.id}" aria-label="View details for ${recipe.name}">View Details</a>
                <button class="favorite-button ${isFavorite ? "is-favorite" : ""}" type="button"
                        data-id="${recipe.id}" aria-pressed="${isFavorite}">${isFavorite ? "Added" : "Save"}</button>
            </div>
        </div>
        `;
    }

    cardsSection.innerHTML = html || '<p class="empty-state" role="status">No recipes found.</p>';
}

function applyFiltersAndSort() {
    let query = searchInput.value.trim();
    let category = categoryFilter.value;
    let diet = dietFilter.value;
    let maxPrepTime = prepTimeFilter.value;
    let maxCalories = caloriesFilter.value;

    let filtered = allRecipes.filter(recipe =>
        (!query || matchesSearch(recipe, query))
        && matchesCategory(recipe, category)
        && matchesDiet(recipe, diet)
        && isWithinMaximum(recipe, "prepTimeMinutes", maxPrepTime)
        && isWithinMaximum(recipe, "caloriesPerServing", maxCalories)
    );

    renderRecipes(sortRecipes(filtered, sortFilter.value));
}

searchInput.addEventListener("input", applyFiltersAndSort);
categoryFilter.addEventListener("change", applyFiltersAndSort);
dietFilter.addEventListener("change", applyFiltersAndSort);
prepTimeFilter.addEventListener("input", applyFiltersAndSort);
caloriesFilter.addEventListener("input", applyFiltersAndSort);
sortFilter.addEventListener("change", applyFiltersAndSort);

cardsSection.addEventListener("click", (event) => {
    let button = event.target.closest(".favorite-button");
    if (!button) return;

    let id = button.dataset.id;

    let isFavorite = button.classList.toggle("is-favorite");

    button.textContent = isFavorite ? "Added" : "Save";
    button.setAttribute("aria-pressed", isFavorite);

    if (isFavorite) {
        addToFavorites(id);
    } else {
        removeFromFavorites(id);
    }
});

async function init() {
    try {
        allRecipes = await fetchRecipes();
    } catch (error) {
        cardsSection.innerHTML =
            '<p class="empty-state" role="alert">Recipes could not be loaded. Please try again.</p>';
        return;
    }

    applyFiltersAndSort();
}

init();