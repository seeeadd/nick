/**
 * NICK FOWLER BLACK FRIDAY SALES PAGE
 * Interactive JavaScript
 */

// ============================================
// FAQ ACCORDION
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');

        question.addEventListener('click', () => {
            // Close all other FAQ items
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });

            // Toggle current item
            item.classList.toggle('active');
        });
    });
});

// ============================================
// COUNTDOWN TIMER
// ============================================

function initCountdown() {
    // Set end date to 72 hours from now
    const endDate = new Date();
    endDate.setHours(endDate.getHours() + 72);

    // Store in localStorage if not already set
    if (!localStorage.getItem('countdownEndDate')) {
        localStorage.setItem('countdownEndDate', endDate.toISOString());
    }

    // Get the stored end date
    const storedEndDate = new Date(localStorage.getItem('countdownEndDate'));

    function updateCountdown() {
        const now = new Date().getTime();
        const distance = storedEndDate.getTime() - now;

        // Calculate time units
        const hours = Math.floor(distance / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        // Update the display
        const hoursEl = document.getElementById('hours');
        const minutesEl = document.getElementById('minutes');
        const secondsEl = document.getElementById('seconds');

        if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
        if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
        if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');

        // If countdown is finished
        if (distance < 0) {
            if (hoursEl) hoursEl.textContent = '00';
            if (minutesEl) minutesEl.textContent = '00';
            if (secondsEl) secondsEl.textContent = '00';
            clearInterval(countdownInterval);
        }
    }

    // Update immediately
    updateCountdown();

    // Update every second
    const countdownInterval = setInterval(updateCountdown, 1000);
}

// Initialize countdown when DOM is loaded
document.addEventListener('DOMContentLoaded', initCountdown);

// ============================================
// SMOOTH SCROLL FOR CTA BUTTONS
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    const ctaButtons = document.querySelectorAll('a[href^="#"]');

    ctaButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            const href = this.getAttribute('href');

            // Only apply smooth scroll to internal links
            if (href.startsWith('#') && href.length > 1) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);

                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
});

// ============================================
// ANIMATED NUMBER COUNTER (OPTIONAL)
// ============================================

function animateNumbers() {
    const statNumbers = document.querySelectorAll('.stat-number');

    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                entry.target.classList.add('counted');
                animateNumber(entry.target);
            }
        });
    }, observerOptions);

    statNumbers.forEach(number => observer.observe(number));
}

function animateNumber(element) {
    const text = element.textContent;
    const hasPlus = text.includes('+');
    const hasDollar = text.includes('$');
    const hasK = text.includes('K');
    const hasM = text.includes('M');

    // Extract just the number
    let numberStr = text.replace(/[^0-9.]/g, '');
    let targetNumber = parseFloat(numberStr);

    if (isNaN(targetNumber)) return;

    const duration = 2000; // 2 seconds
    const steps = 60;
    const increment = targetNumber / steps;
    let current = 0;
    let step = 0;

    const timer = setInterval(() => {
        current += increment;
        step++;

        if (step >= steps) {
            current = targetNumber;
            clearInterval(timer);
        }

        // Format the number
        let displayValue = Math.floor(current);
        let formattedValue = '';

        if (hasDollar) formattedValue += '$';
        formattedValue += displayValue;
        if (hasK) formattedValue += 'K';
        if (hasM) formattedValue += 'M';
        if (hasPlus) formattedValue += '+';

        element.textContent = formattedValue;
    }, duration / steps);
}

// Initialize number animation when DOM is loaded
document.addEventListener('DOMContentLoaded', animateNumbers);

// ============================================
// VIDEO PLACEHOLDER INTERACTION
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    const videoPlaceholder = document.querySelector('.video-placeholder');
    const playButton = document.querySelector('.video-play-button');

    if (playButton) {
        playButton.addEventListener('click', function() {
            // This is where you would embed the actual video
            // For now, just show an alert
            alert('Video player would load here. Replace this with your actual VSL video embed code.');

            // Example: Replace placeholder with actual video embed
            // videoPlaceholder.innerHTML = '<iframe src="YOUR_VIDEO_URL" ...></iframe>';
        });
    }
});

// ============================================
// MODULE ACCORDION (OPTIONAL)
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    const moduleHeaders = document.querySelectorAll('.module-header');

    moduleHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const moduleCard = this.parentElement;
            const isActive = moduleCard.classList.contains('active');

            // Toggle active state
            moduleCard.classList.toggle('active');

            // Optional: Add rotation to an arrow icon if you add one
            const content = moduleCard.querySelector('.module-content');
            if (content) {
                if (isActive) {
                    content.style.display = 'none';
                } else {
                    content.style.display = 'block';
                }
            }
        });
    });

    // Show all modules by default (you can change this behavior)
    document.querySelectorAll('.module-card').forEach(card => {
        card.classList.add('active');
        const content = card.querySelector('.module-content');
        if (content) content.style.display = 'block';
    });
});

// ============================================
// SCROLL ANIMATIONS (OPTIONAL)
// ============================================

function addScrollAnimations() {
    const animatedElements = document.querySelectorAll('.stat-card, .objection-card, .step-card, .module-card, .bonus-card, .avatar-card');

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// Initialize scroll animations when DOM is loaded
document.addEventListener('DOMContentLoaded', addScrollAnimations);

// ============================================
// PREVENT COUNTDOWN RESET ON PAGE REFRESH
// ============================================

// Reset countdown button (for testing purposes - remove in production)
function resetCountdown() {
    localStorage.removeItem('countdownEndDate');
    location.reload();
}

// Uncomment to add a reset button for testing:
// Add this to HTML: <button onclick="resetCountdown()">Reset Timer</button>
