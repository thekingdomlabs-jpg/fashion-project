// We wrap everything in this to ensure the HTML loads first!
document.addEventListener('DOMContentLoaded', function() {
    
    // --- TEST MESSAGE ---
    // This will print in your browser's Developer Console to prove it is linked properly!
    console.log("Success! The Gidan Zane JavaScript is connected and running.");

    // --- FEATURE 1: LUXURY STICKY NAVIGATION ---
    const navbar = document.querySelector('nav');
    
    // Only run this if the navbar actually exists on the page
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // --- FEATURE 2: INTERACTIVE WISHLIST (HEARTS) ---
    const heartIcons = document.querySelectorAll('.heart-icon');

    // Only run this if it finds heart icons on the page (like on the Home page)
    if (heartIcons.length > 0) {
        heartIcons.forEach(function(heart) {
            heart.addEventListener('click', function() {
                
                if (this.style.color === 'red') {
                    this.style.color = '#2D2A26'; // Changes back to espresso
                    alert("Item removed from your wishlist.");
                } else {
                    this.style.color = 'red'; // Changes to red
                    alert("Beautiful choice! Added to your Gidan Zane wishlist.");
                }
                
            });
        });
    }

});