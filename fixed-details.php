<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Pancake | Recipe Explorer</title>
        <link rel="stylesheet" href="static/css/header.css">
        <link rel="stylesheet" href="static/css/fixed-details.css">
        <script src="static/js/fixed-details.js" defer></script>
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
                <a href="index.php">Home</a>
                <a href="recipes.php" aria-current="page">Recipes</a>
                <a href="nutrition.php">Nutrition</a>
                <a href="contact.php">Contact</a>
            </nav>
        </header>

        <main id="recipe-details">
            <article class="fixed-recipe-page">
                <div class="fixed-recipe-back">
                    <a class="fixed-recipe-button fixed-recipe-back-link" href="recipes.php">
                        Back to Recipes
                    </a>
                </div>

                <section class="fixed-recipe-hero">
                    <div class="fixed-recipe-media">
                        <div class="fixed-recipe-gallery">
                            <img src="static/images/pic1.jpg" alt="Pancake">
                            <img src="static/images/pic2.jpg" alt="Pancake preparation">
                        </div>

                        <button id="favorite-button" class="fixed-recipe-button favorite-button"
                                type="button" aria-pressed="false">
                            Add to Favorites
                        </button>
                    </div>

                    <div class="fixed-recipe-heading">
                        <p class="fixed-recipe-category">Low-Carb</p>
                        <h1>Pancake</h1>
                        <p>
                            Pancakes are fluffy, golden, and lightly sweet, making them a
                            comforting breakfast favorite served warm with your choice of toppings.
                        </p>
                    </div>

                    <dl class="fixed-recipe-info" aria-label="Nutrition summary">
                        <div><dt>Calories</dt><dd>222 kcal</dd></div>
                        <div><dt>Protein</dt><dd>35 g</dd></div>
                        <div><dt>Fat</dt><dd>4 g</dd></div>
                        <div><dt>Carbohydrates</dt><dd>8 g</dd></div>
                    </dl>
                </section>

                <section class="fixed-recipe-section fixed-recipe-video-section">
                    <h2>Recipe Video</h2>
                    <video controls playsinline preload="metadata" poster="static/images/pic2.jpg">
                        <source src="static/images/video.mp4" type="video/mp4">
                        Your browser does not support the video element.
                    </video>
                </section>

                <div class="fixed-recipe-content">
                    <section class="fixed-recipe-section">
                        <h2>Ingredients</h2>
                        <ul class="fixed-recipe-ingredients">
                            <li><label><input type="checkbox"><span>⅔ cup plain Greek yogurt</span></label></li>
                            <li><label><input type="checkbox"><span>1 tablespoon lime juice</span></label></li>
                            <li><label><input type="checkbox"><span>Pepper, to taste</span></label></li>
                            <li><label><input type="checkbox"><span>⅛ teaspoon chili powder</span></label></li>
                            <li><label><input type="checkbox"><span>1 avocado, cubed, divided</span></label></li>
                            <li><label><input type="checkbox"><span>2 chicken breasts, cooked and shredded</span></label></li>
                            <li><label><input type="checkbox"><span>1 celery stalk, diced</span></label></li>
                            <li><label><input type="checkbox"><span>2 tablespoons diced red onion</span></label></li>
                            <li><label><input type="checkbox"><span>Kosher salt, to taste</span></label></li>
                            <li><label><input type="checkbox"><span>Low-carb bread, for serving, optional</span></label></li>
                            <li><label><input type="checkbox"><span>Fresh cilantro leaves, for garnish</span></label></li>
                        </ul>
                    </section>

                    <section class="fixed-recipe-section">
                        <h2>Cooking Instructions</h2>
                        <ol class="fixed-recipe-instructions">
                            <li>
                                In a blender or food processor, combine the yogurt, lime juice,
                                pepper, and chili powder and pulse to combine. Add ½ of the
                                avocado and blend until creamy.
                            </li>
                            <li>
                                In a medium bowl, combine the chicken, yogurt sauce, celery,
                                the remaining ½ avocado, onion, and salt. Mix until well combined.
                            </li>
                            <li>
                                Serve on low-carb bread and garnish with cilantro, or as desired.
                            </li>
                            <li>Enjoy!</li>
                        </ol>
                    </section>
                </div>

                <section class="fixed-recipe-section fixed-recipe-nutrition">
                    <h2>Nutrition Information</h2>
                    <dl>
                        <div><dt>Calories</dt><dd>222 kcal</dd></div>
                        <div><dt>Protein</dt><dd>35 g</dd></div>
                        <div><dt>Fat</dt><dd>4 g</dd></div>
                        <div><dt>Carbohydrates</dt><dd>8 g</dd></div>
                        <div><dt>Fiber</dt><dd>0 g</dd></div>
                        <div><dt>Sugar</dt><dd>6 g</dd></div>
                    </dl>
                </section>
            </article>
        </main>

        <footer class="site-footer">
            <div class="footer-inner">
                <p class="copyright">&copy; 2026 Recipe Explorer. All rights reserved.</p>
                <nav class="footer-social" aria-label="Social media">
                    <a href="https://www.instagram.com/recipes_of_the_future"
                       target="_blank" rel="noopener noreferrer">Instagram</a>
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
