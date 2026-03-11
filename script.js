// Scroll Reveal Animation
const revealElements = document.querySelectorAll('.reveal');

const scrollReveal = function() {
    revealElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (elementTop < windowHeight * 0.85) {
            element.classList.add('active');
        }
    });
};

// Initial call
window.addEventListener('load', scrollReveal);
// Scroll listener
window.addEventListener('scroll', scrollReveal);

// Stripe Checkout Integration
const buyButton = document.getElementById('buy-button');

buyButton.addEventListener('click', () => {
    // Placeholder Stripe Checkout URL
    // In a real production scenario, this would be a URL generated via the Stripe API
    // or a direct link to a Stripe Payment Link.
    const stripeCheckoutUrl = 'https://buy.stripe.com/test_placeholder'; 
    
    // Add a small loading effect
    buyButton.innerText = 'Redirecting...';
    buyButton.style.opacity = '0.7';
    buyButton.disabled = true;

    setTimeout(() => {
        window.location.href = stripeCheckoutUrl;
    }, 800);
});

// Smooth Scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});
