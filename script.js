// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    // Get all navigation links
    const navLinks = document.querySelectorAll('.nav-list a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // CTA Button Actions
    const ctaButtons = document.querySelectorAll('.cta-button, .hero-cta, .final-cta-button');
    
    ctaButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Simulate CTA action - in a real scenario, this would open a contact form or redirect
            alert('Obrigado pelo interesse! Em breve um especialista entrará em contato com você.');
        });
    });

    // Header scroll effect
    const header = document.querySelector('.header');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.backgroundColor = '#FFFFFF';
            header.style.backdropFilter = 'none';
        }
        
        lastScrollTop = scrollTop;
    });

    // Animate elements on scroll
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

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.service-card, .step, .case-card');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Mobile menu toggle (for responsive design)
    const createMobileMenu = () => {
        const header = document.querySelector('.header-content');
        const nav = document.querySelector('.nav');
        
        // Create mobile menu button
        const menuButton = document.createElement('button');
        menuButton.className = 'mobile-menu-button';
        menuButton.innerHTML = '☰';
        menuButton.style.display = 'none';
        menuButton.style.background = 'none';
        menuButton.style.border = 'none';
        menuButton.style.fontSize = '1.5rem';
        menuButton.style.color = '#1A202C';
        menuButton.style.cursor = 'pointer';
        
        // Insert button before nav
        header.insertBefore(menuButton, nav);
        
        // Toggle mobile menu
        menuButton.addEventListener('click', function() {
            nav.classList.toggle('mobile-nav-open');
        });
        
        // Show/hide mobile menu button based on screen size
        const checkScreenSize = () => {
            if (window.innerWidth <= 768) {
                menuButton.style.display = 'block';
                nav.style.display = nav.classList.contains('mobile-nav-open') ? 'block' : 'none';
            } else {
                menuButton.style.display = 'none';
                nav.style.display = 'block';
                nav.classList.remove('mobile-nav-open');
            }
        };
        
        window.addEventListener('resize', checkScreenSize);
        checkScreenSize();
    };
    
    createMobileMenu();

    // Form validation (for future contact form)
    window.validateForm = function(form) {
        const inputs = form.querySelectorAll('input[required], textarea[required]');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!input.value.trim()) {
                input.style.borderColor = '#E53E3E';
                isValid = false;
            } else {
                input.style.borderColor = '#E2E8F0';
            }
        });
        
        return isValid;
    };

    // Analytics tracking (placeholder for future implementation)
    window.trackEvent = function(eventName, properties = {}) {
        console.log('Event tracked:', eventName, properties);
        // Here you would integrate with Google Analytics, Facebook Pixel, etc.
    };

    // Track CTA clicks
    ctaButtons.forEach((button, index) => {
        button.addEventListener('click', function() {
            window.trackEvent('CTA_Click', {
                button_text: this.textContent,
                button_position: index,
                page_url: window.location.href
            });
        });
    });
});

// Add CSS for mobile menu
const mobileMenuStyles = `
    @media (max-width: 768px) {
        .mobile-nav-open {
            display: block !important;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background-color: white;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
            padding: 1rem;
        }
        
        .mobile-nav-open .nav-list {
            flex-direction: column;
            gap: 1rem;
        }
    }
`;

// Inject mobile menu styles
const styleSheet = document.createElement('style');
styleSheet.textContent = mobileMenuStyles;
document.head.appendChild(styleSheet);