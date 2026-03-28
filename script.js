/* ============================================
   RMPRO FILMS WEBSITE - JAVASCRIPT
   Mobile Navigation & Scroll Animations
   ============================================ */

// Mobile navigation toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav-links');

navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Smooth scrolling for anchor links with offset for sticky header
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const headerHeight = document.querySelector('nav').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight - 20;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Add scroll animation to pricing cards and term blocks
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.pricing-card, .term-block').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});


// ============================================
// REVIEWS FUNCTIONALITY
// ============================================

// Load reviews from localStorage
function loadReviews() {
    const reviews = JSON.parse(localStorage.getItem('rmproFilmsReviews')) || [];
    const reviewsGrid = document.getElementById('reviewsGrid');
    
    if (reviews.length === 0) {
        reviewsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--text-light); padding: 2rem;">No reviews yet. Be the first to share your experience!</p>';
        return;
    }

    reviewsGrid.innerHTML = reviews.map(review => `
        <div class="review-card">
            <div class="review-header">
                <span class="review-name">${escapeHtml(review.name)}</span>
                <span class="review-rating">${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}</span>
            </div>
            <div class="review-service"><strong>Service:</strong> ${escapeHtml(review.service)}</div>
            <p class="review-text">${escapeHtml(review.review)}</p>
        </div>
    `).join('');
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Handle review form submission
const reviewForm = document.getElementById('reviewForm');
if (reviewForm) {
    reviewForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = {
            name: document.getElementById('reviewName').value,
            email: document.getElementById('reviewEmail').value,
            service: document.getElementById('reviewService').value,
            rating: parseInt(document.querySelector('input[name="rating"]:checked').value),
            review: document.getElementById('reviewText').value,
            date: new Date().toLocaleDateString()
        };
        
        // Get existing reviews
        let reviews = JSON.parse(localStorage.getItem('rmproFilmsReviews')) || [];
        
        // Add new review
        reviews.unshift(formData);
        
        // Keep only last 50 reviews
        reviews = reviews.slice(0, 50);
        
        // Save to localStorage
        localStorage.setItem('rmproFilmsReviews', JSON.stringify(reviews));
        
        // Show success message
        const successMessage = document.getElementById('successMessage');
        successMessage.style.display = 'flex';
        
        // Reset form
        reviewForm.reset();
        
        // Reload reviews display
        loadReviews();
        
        // Hide success message after 5 seconds
        setTimeout(() => {
            successMessage.style.display = 'none';
        }, 5000);
    });
}

// Load reviews on page load
loadReviews();
