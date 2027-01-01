<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Recipe Explorer | Contact</title>
    <link rel="stylesheet" href="static/css/header.css">
    <link rel="stylesheet" href="static/css/contact.css">
    <script src="static/js/contact-validation.js" defer></script>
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
                <a href="index.php" >Home</a>
                <a href="recipes.php">Recipes</a>
                <a href="nutrition.php">Nutrition</a>
                <a href="contact.php" aria-current="page">Contact</a>
            </nav>
            <button id="theme-toggle" class="theme-toggle" type="button" aria-pressed="false"></button>
        </header>

        <main>

            <section id="team-details" class="page-section" aria-labelledby="team-heading">
                <h2 id="team-heading">Meet the Team</h2>
                <p class="section-intro">Recipe Explorer was built by two CS students who wanted to pass Webpage Design and Internet Programming.</p>

                <div class="team-grid">
                    <article class="team-card">
                        <img src="static/images/najjar.webp" alt="Najjar avatar">
                        <div>
                            <h3>Mohammad Najjar</h3>
                            <p class="team-role">JavaScript &amp; API Integration</p>
                            <p class="team-bio">Handles API fetching, filtering, and interactive logic.</p>
                            <a href="mailto:moh20250049@std.psut.edu.jo">moh20250049@std.psut.edu.jo</a>
                        </div>
                    </article>

                    <article class="team-card">
                        <img src="static/images/araby.webp" alt="Araby Avatar">
                        <div>
                            <h3>Mohammad Araby</h3>
                            <p class="team-role">UI Design &amp; Frontend Layout</p>
                            <p class="team-bio">Focuses on page structure, responsive layouts, and visual styling.</p>
                            <a href="mailto:mhd20250141@std.psut.edu.jo">mhd20250141@std.psut.edu.jo</a>
                        </div>
                    </article>
                </div>
            </section>


            <section class="contact-us">

                <form id="contact-form" novalidate> 
                <fieldset class="form-section">
                    <legend>Contact Details</legend>
                    <div class="form-row">

                        <div class="field">
                            <label>Name
                                <input type="text" id="name" name="name" minlength="5" maxlength="25" placeholder="Full name" required>
                            </label>
                            <small class="error-msg" aria-live="polite"></small>
                        </div>

                        <div class="field">
                            <label>Email
                                <input type="email" id="email" name="email" placeholder="Email@example.com" required>
                            </label>
                            <small class="error-msg" aria-live="polite"></small>
                        </div>

                        <div class="field">
                            <label>Subject
                                <select id="subject" name="subject" required>
                                    <option selected hidden disabled value="">Please select a reason.</option>
                                    <option value="err">Recipe or Nutrition Error</option>
                                    <option value="bug">Report a bug</option>
                                    <option value="req">Feature Request</option>
                                    <option value="acc">Account or login issue</option>
                                    <option value="gen">General Feedback / Other</option>
                                </select>
                            </label>
                            <small class="error-msg" aria-live="polite"></small>
                        </div>
                    </div>
                    <fieldset>
                        <legend>Personal Details</legend>
                        <fieldset>
                            <legend>Gender</legend>
                            <div class="field">
                                <div class="radio-options">
                                    <label class="radio-option">
                                        <input type="radio" id="gender-male" name="gender" value="m" required>
                                        <span>Male</span>
                                    </label>
                                    <label class="radio-option">
                                        <input type="radio" id="gender-female" name="gender" value="f">
                                        <span>Female</span>
                                    </label>
                                    <label class="radio-option">
                                        <input type="radio" id="gender-other" name="gender" value="o">
                                        <span>Rather not say</span>
                                    </label>
                                </div>
                                <small class="error-msg" aria-live="polite"></small>
                            </div>
                        </fieldset>
                        <div class="form-row">
                            <div class="field">
                                <label>Weight (kg)
                                    <input type="number" id="weight" name="weight" min="25" max="250" step="0.1" placeholder="67.9" required>
                                </label>
                                <small class="error-msg" aria-live="polite"></small>
                            </div>
                            <div class="field">
                                <label>Height (cm)
                                    <input type="number" id="height" name="height" min="100" max="250" step="1" placeholder="167" required>
                                </label>
                                <small class="error-msg" aria-live="polite"></small>
                            </div>
                            <div class="field">
                                <label for="dob">Date of Birth</label>
                                <input type="date" id="dob" name="dob" required>
                                <small class="error-msg" aria-live="polite"></small>
                            </div>
                        </div>
                    </fieldset>
                    <fieldset class="form-section">
                        <legend>Your Message</legend>
                        <div class="field">
                            <label>Message us!
                                <textarea id="message" name="message" rows="5" minlength="10" maxlength="1000" placeholder="Tell us what happened and how we can help!" required></textarea>
                            </label>
                            <small class="error-msg" aria-live="polite"></small>
                        </div>
                    </fieldset>
                </fieldset>
                <button type="submit" class="submit-btn">Submit form</button>
                </form>
            </section>

            <section id="reach-us" class="page-section" aria-labelledby="reach-us-heading">
                <h2 id="reach-us-heading">How to Reach Us?</h2>
                <p class="section-intro">Find us in Al Rawabi, Amman, Jordan.</p>
                <div class="map-wrapper">
                    <iframe
                        title="Map showing Recipe Explorer location in Al Rawabi, Amman, Jordan"
                        src="https://www.openstreetmap.org/export/embed.html?bbox=35.8380%2C32.0030%2C35.8580%2C32.0170&amp;layer=mapnik&amp;marker=32.0100%2C35.8480"
                        loading="lazy">
                    </iframe>
                </div>
            </section>
        </main>
        <footer class="site-footer">
            <div class="footer-inner">
                <p class="copyright">&copy; 2026 Recipe Explorer. All rights reserved.</p>

                <nav class="footer-social" aria-label="Social media">
                    <a href="https://www.instagram.com/recipes_of_the_future?lqvp=MW00dmc3dTF0bnBheA%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer">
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