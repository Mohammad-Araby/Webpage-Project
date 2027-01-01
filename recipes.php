<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Recipe Explorer</title>
        <link rel="stylesheet" href="static/css/header.css">
        <link rel="stylesheet" href="static/css/recipes.css">
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <script src="static/js/theme.js"></script>
    </head>
    <body>
        <header>
            <div class="brand">
                <a class="brand-link" href="index.php">
                    <h1>Recipe Explorer</h1>
                    <img src="static/images/logo.png" alt="Recipe Explorer home">
                </a>
            </div>
            <nav aria-label="Recipes">
                <a href="index.php">Home</a>
                <a href="recipes.php" aria-current="page">Recipes</a>
                <a href="nutrition.php">Nutrition</a>
                <a href="contact.php">Contact</a>
            </nav>
            <button id="theme-toggle" class="theme-toggle" type="button" aria-pressed="false"></button>
        </header>

        <div class="page-heading">
            <h1>Recipes</h1>
            <p>Browse, search, and filter meals</p>
        </div>

        <div class="search-sort">
            <input
                type="search"
                id="recipe-search"
                name="query"
                placeholder="Search recipes by name..."
                autocomplete="off"
            />

            <div class="filter-controls">
                <label>
                    Category
                    <select id="category-filter">
                        <option value="">All categories</option>
                        <option value="beef">Beef</option>
                        <option value="chicken">Chicken</option>
                        <option value="seafood">Seafood</option>
                        <option value="vegetarian">Vegetarian</option>
                        <option value="dessert">Dessert</option>
                    </select>
                </label>

                <label>
                    Dietary preference
                    <select id="diet-filter">
                        <option value="">Any diet</option>
                        <option value="vegetarian">Vegetarian</option>
                        <option value="vegan">Vegan</option>
                    </select>
                </label>

                <label>
                    Max preparation time (minutes)
                    <input id="prep-time-filter" type="number" min="0" placeholder="Any">
                </label>

                <label>
                    Max calories
                    <input id="calories-filter" type="number" min="0" placeholder="Any">
                </label>

                <label>
                    Sort by
                    <select id="sort-filter">
                        <option value="">No sorting</option>
                        <option value="name-asc">Name (A-Z)</option>
                        <option value="name-desc">Name (Z-A)</option>
                        <option value="calories-asc">Calories (low to high)</option>
                        <option value="calories-desc">Calories (high to low)</option>
                        <option value="prep-asc">Preparation time (low to high)</option>
                        <option value="prep-desc">Preparation time (high to low)</option>
                    </select>
                </label>
            </div>
        </div>

        <div class="cards-section" id="cards-section">
            <div class="card">
                <img src="https://www.magnific.com/free-photos-vectors/gray-colour" alt="" class="card-img">
                <p class="card-title" >Recipe name</p>
                <p class="card-category">Breakfast</p>
                <p class="card-description">A short description of the recipe.</p>
                <p class="card-calories">320 cal</p>
                <div class="card-actions">
                    <button class="card-button" type="button">View Details</button>
                    <button class="favorite-button" type="button">Add to favorites</button>
                </div>
            </div>
            <div class="card">
                <img src="https://www.magnific.com/free-photos-vectors/gray-colour" alt="" class="card-img">
                <p class="card-title" >Recipe name</p>
                <p class="card-category">Breakfast</p>
                <p class="card-description">A short description of the recipe.</p>
                <p class="card-calories">320 cal</p>
                <div class="card-actions">
                    <button class="card-button" type="button">View Details</button>
                    <button class="favorite-button" type="button">Add to favorites</button>
                </div>
            </div>
            <div class="card">
                <img src="https://www.magnific.com/free-photos-vectors/gray-colour" alt="" class="card-img">
                <p class="card-title" >Recipe name</p>
                <p class="card-category">Breakfast</p>
                <p class="card-description">A short description of the recipe.</p>
                <p class="card-calories">320 cal</p>
                <div class="card-actions">
                    <button class="card-button" type="button">View Details</button>
                    <button class="favorite-button" type="button">Add to favorites</button>
                </div>
            </div>
            <div class="card">
                <img src="https://www.magnific.com/free-photos-vectors/gray-colour" alt="" class="card-img">
                <p class="card-title" >Recipe name</p>
                <p class="card-category">Breakfast</p>
                <p class="card-description">A short description of the recipe.</p>
                <p class="card-calories">320 cal</p>
                <div class="card-actions">
                    <button class="card-button" type="button">View Details</button>
                    <button class="favorite-button" type="button">Add to favorites</button>
                </div>
            </div>
            <div class="card">
                <img src="https://www.magnific.com/free-photos-vectors/gray-colour" alt="" class="card-img">
                <p class="card-title" >Recipe name</p>
                <p class="card-category">Breakfast</p>
                <p class="card-description">A short description of the recipe.</p>
                <p class="card-calories">320 cal</p>
                <div class="card-actions">
                    <button class="card-button" type="button">View Details</button>
                    <button class="favorite-button" type="button">Add to favorites</button>
                </div>
            </div>
            <div class="card">
                <img src="https://www.magnific.com/free-photos-vectors/gray-colour" alt="" class="card-img">
                <p class="card-title" >Recipe name</p>
                <p class="card-category">Breakfast</p>
                <p class="card-description">A short description of the recipe.</p>
                <p class="card-calories">320 cal</p>
                <div class="card-actions">
                    <button class="card-button" type="button">View Details</button>
                    <button class="favorite-button" type="button">Add to favorites</button>
                </div>
            </div>
            <div class="card">
                <img src="https://www.magnific.com/free-photos-vectors/gray-colour" alt="" class="card-img">
                <p class="card-title" >Recipe name</p>
                <p class="card-category">Breakfast</p>
                <p class="card-description">A short description of the recipe.</p>
                <p class="card-calories">320 cal</p>
                <div class="card-actions">
                    <button class="card-button" type="button">View Details</button>
                    <button class="favorite-button" type="button">Add to favorites</button>
                </div>
            </div>
        </div>

        <footer class="site-footer">
            <div class="footer-inner">
                <p class="copyright">&copy; 2026 Recipe Explorer. All rights reserved.</p>

                <nav class="footer-social" aria-label="Social media">
                    <a href="https://www.instagram.com/recipes_of_the_future" target="_blank" rel="noopener noreferrer">
                        <span>Instagram</span>
                    </a>
                </nav>

                <div class="footer-contact">
                    <a href="mailto:hello@recipeexplorer.example">hello@recipeexplorer.example</a>
                    <span class="footer-dot" aria-hidden="true">&bull;</span>
                    <a href="tel:+962000000000">+962 00 000 0000</a>
                    <span class="footer-dot" aria-hidden="true">&bull;</span>
                    <a class="footer-support" href="contact.php#contact-form">Contact Us</a>
                </div>
            </div>
        </footer>
        <script src="static/js/recipes.js" defer></script>
    </body>
</html>