function openModal(title, description) {
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalDescription').textContent = description;
    document.getElementById('productModal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('productModal').style.display = 'none';
}

// Close modal on click outside
document.getElementById('productModal').addEventListener('click', e => {
    if (e.target === e.currentTarget) closeModal();
});

document.querySelector('.close').addEventListener('click', closeModal);

// Contact Form
document.getElementById('contact-form').addEventListener('submit', function (e) {
    e.preventDefault();
    document.getElementById('form-msg').textContent = "Thanks for contacting us!";
    this.reset();
});

// Smooth scroll for navigation
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Header scroll effect
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.padding = '15px 0';
        header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
    } else {
        header.style.padding = '20px 0';
        header.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

// Add to cart animation
document.querySelectorAll('.card button').forEach(button => {
    button.addEventListener('click', function(e) {
        e.stopPropagation();
        const originalText = this.textContent;
        this.textContent = 'Added!';
        this.style.background = 'var(--accent)';
        this.style.color = 'var(--dark)';
        
        setTimeout(() => {
            this.textContent = originalText;
            this.style.background = '';
            this.style.color = '';
        }, 1500);
    });
});

