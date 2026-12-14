let favoriteButton = document.getElementById("favorite-button");
let ingredientCheckboxes = document.querySelectorAll(".fixed-recipe-ingredients input");
let favoriteId = "pancake";

function getFavorites() {
    let storedFavorites = localStorage.getItem("favorites");

    if (!storedFavorites) return [];

    try {
        let favorites = JSON.parse(storedFavorites);
        return Array.isArray(favorites) ? favorites : [];
    } catch (error) {
        console.error("Could not read saved favorites.", error);
        return [];
    }
}

function updateFavoriteButton(isFavorite) {
    favoriteButton.textContent = isFavorite ? "Added to Favorites" : "Add to Favorites";
    favoriteButton.setAttribute("aria-pressed", String(isFavorite));
}

let favorites = getFavorites();
let isFavorite = favorites.includes(favoriteId);
updateFavoriteButton(isFavorite);

favoriteButton.addEventListener("click", () => {
    favorites = getFavorites();
    isFavorite = favorites.includes(favoriteId);

    let nextFavorites = isFavorite
        ? favorites.filter(id => id !== favoriteId)
        : [...favorites, favoriteId];

    localStorage.setItem("favorites", JSON.stringify(nextFavorites));
    updateFavoriteButton(!isFavorite);
});

ingredientCheckboxes.forEach(checkbox => {
    checkbox.addEventListener("change", () => {
        checkbox.nextElementSibling.classList.toggle("is-checked", checkbox.checked);
    });
});
