<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Recipe Explorer | Home</title>
        <link rel="stylesheet" href="static/css/header.css">
        <link rel="stylesheet" href="static/css/recipes.css">
        <link rel="stylesheet" href="static/css/recipe-details.css">
        <link rel="stylesheet" href="static/css/home.css">
        <script src="static/js/home.js" defer></script>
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
            <nav aria-label="Main">
                <a href="index.php" aria-current="page">Home</a>
                <a href="recipes.php">Recipes</a>
                <a href="nutrition.php">Nutrition</a>
                <a href="contact.php">Contact</a>
            </nav>
            <button id="theme-toggle" class="theme-toggle" type="button" aria-pressed="false"></button>
        </header>
        <main>
        <section class="hero" aria-labelledby="hero-title">
            <img class="hero-img" src="static/images/banner.jpg"
                alt="A table spread with colorful home-cooked dishes">
            <div class="hero-content">
                <h2 id="hero-title">Find your next favorite meal</h2>
                <p>Discover carefully crafted recipes made with quality ingredients,
                clear instructions, and balanced nutrition.</p>
                <div class="hero-actions">
                    <a class="btn btn-primary" href="recipes.php">Explore Recipes</a>
                    <button class="btn btn-secondary" id="random-meal-btn" type="button">
                        What Should I Eat Today?
                    </button>
                </div>
            </div>
        </section>

        <section class="home-section featured-categories" aria-labelledby="categories-heading">
            <h2 id="categories-heading">Featured Categories</h2>
            <div class="cards-section">
                <div class="card">
                    <img class="card-img" src="static/images/chicken.webp"
                        alt="Chicken recipe">
                    <p class="card-title">Chicken</p>
                    <p class="card-description">Hearty chicken dishes for flavorful meals.</p>
                </div>

                <div class="card">
                    <img class="card-img" src="static/images/seafood.webp"
                        alt="Seafood recipe">
                    <p class="card-title">Seafood</p>
                    <p class="card-description">Light seafood dishes packed with flavor.</p>
                </div>

                <div class="card">
                    <img class="card-img" src="static/images/vegetarian.webp"
                        alt="Vegetarian recipe">
                    <p class="card-title">Vegetarian</p>
                    <p class="card-description">Fresh meat-free recipes with plenty of flavor.</p>
                </div>

                <div class="card">
                    <img class="card-img" src="static/images/desserts.webp"
                        alt="Dessert recipe">
                    <p class="card-title">Desserts</p>
                    <p class="card-description">Sweet treats for every occasion.</p>
                </div>
            </div>
        </section>

        <section class="home-section" aria-labelledby="rotd-heading">
            <h2 id="rotd-heading">Recipe of the Day</h2>
            <div id="recipe-of-day-card"></div>
        </section>
        
        <section class="home-section" aria-labelledby="featured-heading">
            <h2 id="featured-heading">Featured Recipes</h2>
            <div class="cards-section" id="random-recipes-cards"></div>
        </section>

        </main>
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
    </body>
</html>