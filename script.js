/**
 * Interactive logic for EduPro Website
 */

// --- MOBILE MENU ---
const mobileBtn = document.getElementById('mobile-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-link');

// Toggle mobile menu visibility
mobileBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Auto-close menu when a navigation link is clicked
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
    });
});

// --- CONTACT FORM SUBMISSION (AJAX) ---
const contactForm = document.querySelector('#contact form');
const successModal = document.getElementById('success-modal');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Use Fetch API to send form data without refreshing the page
        const response = await fetch(contactForm.action, { 
            method: 'POST', 
            body: new FormData(contactForm), 
            headers: { 'Accept': 'application/json' }
        });
        
        if (response.ok) { 
            successModal.classList.remove('hidden'); 
            contactForm.reset(); 
        } else { 
            alert("Oops! There was an error sending your message."); 
        }
    });
}

// Function to hide the success modal
function closeModal() { 
    successModal.classList.add('hidden'); 
}

// --- HERO CAROUSEL ---
let currentSlide = 0;
const slides = document.querySelectorAll('.carousel-item');

function changeSlide(dir) {
    if (slides.length === 0) return;
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + dir + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
}

// Set auto-advance every 6 seconds
setInterval(() => changeSlide(1), 6000);

// --- FAQ ACCORDION ---
function toggleFaq(btn) {
    const content = btn.nextElementSibling;
    const icon = btn.querySelector('i');
    
    content.classList.toggle('open');
    icon.classList.toggle('rotate-45');
}