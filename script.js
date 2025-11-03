document.addEventListener('DOMContentLoaded', () => {
    // 1. Get the necessary elements from the HTML
    const menuToggle = document.querySelector('.menu-toggle');
    const navbarItems = document.querySelector('.navbar-items');
    const menuIconOpen = document.querySelector('.menu-icon-open');  // The Bars icon (🍔)
    const menuIconClose = document.querySelector('.menu-icon-close'); // The X icon (❌)

    // Ensure all elements exist before adding the listener
    if (menuToggle && navbarItems && menuIconOpen && menuIconClose) {
        
        // --- Primary Toggle Logic ---
        menuToggle.addEventListener('click', () => {
            // A. Toggle the 'active' class on the UL to slide the menu open/closed (CSS handles the slide animation)
            navbarItems.classList.toggle('active');
            
            // B. Swap the icons by toggling the 'hidden' class
            menuIconOpen.classList.toggle('hidden');
            menuIconClose.classList.toggle('hidden');
        });

        // --- Optional: Close Menu on Link Click ---
        // This makes the menu close automatically after a user clicks a navigation link on mobile.
        navbarItems.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                // Check if the menu is currently open
                if (navbarItems.classList.contains('active')) {
                    // Close the menu
                    navbarItems.classList.remove('active');
                    
                    // Reset icons back to the hamburger (open) state
                    menuIconOpen.classList.remove('hidden');
                    menuIconClose.classList.add('hidden');
                }
            });
        });
    }
});