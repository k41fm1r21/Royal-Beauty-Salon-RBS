document.addEventListener('DOMContentLoaded', () => {
    let cartCount = 0;
    const cartCountElement = document.getElementById('cart-count');
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');

    // Simulate Add to Cart Action
    addToCartButtons.forEach(button => {
        button.addEventListener('click', () => {
            cartCount++;
            cartCountElement.textContent = cartCount;
            
            // Subtle visual feedback
            button.textContent = "Added!";
            button.style.backgroundColor = "#d07c37";
            
            setTimeout(() => {
                button.textContent = "Add to Cart";
                button.style.backgroundColor = "#000";
            }, 1000);
        });
    });

    // Mobile menu placeholder trigger
    const mobileMenu = document.getElementById('mobile-menu');
    mobileMenu.addEventListener('click', () => {
        alert('Mobile sidebar navigation menu triggered!');
    });
});