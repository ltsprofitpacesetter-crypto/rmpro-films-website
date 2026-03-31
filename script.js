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

document.querySelectorAll('.pricing-card, .term-block').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});


// ============================================
// REVIEWS FUNCTIONALITY WITH SUPABASE
// ============================================

// Supabase Configuration
const SUPABASE_URL = 'https://sunugyhzaubysjojmfsk.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InN1bnVneWh6YXVieXNqb2ptZnNrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ5ODg3MjAsImV4cCI6MjA5MDU2NDcyMH0.8Yd0GzLqNGKnFJCnKQp8xZQJPpLhXVqMqLhXVqMqLhQ';

// Initialize Supabase client
const supabase = {
    url: SUPABASE_URL,
    key: SUPABASE_ANON_KEY,
    
    async query(method, endpoint, data = null) {
        const url = `${this.url}/rest/v1${endpoint}`;
        const options = {
            method,
            headers: {
                'apikey': this.key,
                'Authorization': `Bearer ${this.key}`,
                'Content-Type': 'application/json',
                'Prefer': 'return=representation'
            }
        };
        
        if (data) {
            options.body = JSON.stringify(data);
        }
        
        try {
            const response = await fetch(url, options);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return await response.json();
        } catch (error) {
            console.error('Supabase error:', error);
            return null;
        }
    }
};

// Load reviews from Supabase
async function loadReviews() {
    const reviewsGrid = document.getElementById('reviewsGrid');
    reviewsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--text-light); padding: 2rem;">Loading reviews...</p>';
    
    const reviews = await supabase.query('GET', '/reviews?order=created_at.desc&limit=50');
    
    if (!reviews || reviews.length === 0) {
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
            <p class="review-text">${escapeHtml(review.review_text)}</p>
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
    reviewForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const submitButton = reviewForm.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        submitButton.textContent = 'Submitting...';
        submitButton.disabled = true;
        
        const formData = {
            name: document.getElementById('reviewName').value,
            email: document.getElementById('reviewEmail').value,
            service: document.getElementById('reviewService').value,
            rating: parseInt(document.querySelector('input[name="rating"]:checked').value),
            review_text: document.getElementById('reviewText').value
        };
        
        // Submit to Supabase
        const result = await supabase.query('POST', '/reviews', formData);
        
        if (result) {
            // Show success message
            const successMessage = document.getElementById('successMessage');
            successMessage.style.display = 'flex';
            
            // Reset form
            reviewForm.reset();
            
            // Reload reviews display
            await loadReviews();
            
            // Hide success message after 5 seconds
            setTimeout(() => {
                successMessage.style.display = 'none';
            }, 5000);
        } else {
            alert('Error submitting review. Please try again.');
        }
        
        submitButton.textContent = originalText;
        submitButton.disabled = false;
    });
}

// Load reviews on page load
loadReviews();
