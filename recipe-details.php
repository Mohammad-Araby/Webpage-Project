<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Recipe Details | Recipe Explorer</title>
        <link rel="stylesheet" href="static/css/header.css">
        <link rel="stylesheet" href="static/css/recipe-details.css">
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
            <nav aria-label="Recipe details">
                <a href="index.php">Home</a>
                <a href="recipes.php" aria-current="page">Recipes</a>
                <a href="nutrition.php">Nutrition</a>
                <a href="contact.php">Contact</a>
            </nav>
            <button id="theme-toggle" class="theme-toggle" type="button" aria-pressed="false"></button>
        </header>

        <main id="recipe-details" aria-live="polite">
            <p class="loading-state">Loading recipe...</p>
        </main>

        <footer class="site-footer">
            <div class="footer-inner">
                <p class="copyright">&copy; 2026 Recipe Explorer. All rights reserved.</p>
                <nav class="footer-social" aria-label="Social media">
                    <a href="https://www.instagram.com/recipes_of_the_future" target="_blank" rel="noopener noreferrer">Instagram</a>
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

        <script src="static/js/recipe-details.js" defer></script>
    </body>
</html>
