document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Load Hero Animations ---
    const animatedElements = document.querySelectorAll('.animate-on-load');
    setTimeout(() => {
        animatedElements.forEach(el => el.classList.add('animated'));
    }, 100);

    // --- 2. Sticky Navbar on Scroll ---
    const nav = document.getElementById('main-nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // --- 3. Mobile Navigation Menu Toggle ---
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
            
            // Toggle hamburger animation
            const bars = navToggle.querySelectorAll('.bar');
            if (navMenu.classList.contains('active')) {
                bars[0].style.transform = 'rotate(-45deg) translate(-5px, 6px)';
                bars[1].style.opacity = '0';
                bars[2].style.transform = 'rotate(45deg) translate(-5px, -6px)';
            } else {
                bars[0].style.transform = 'none';
                bars[1].style.opacity = '1';
                bars[2].style.transform = 'none';
            }
        });

        // Close menu when a link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
                const bars = navToggle.querySelectorAll('.bar');
                bars[0].style.transform = 'none';
                bars[1].style.opacity = '1';
                bars[2].style.transform = 'none';
            });
        });
    }

    // --- 4. Menu Filtering System ---
    const filterButtons = document.querySelectorAll('.filter-btn');
    const menuItems = document.querySelectorAll('.menu-item');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Remove active class from other buttons
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const category = btn.getAttribute('data-category');

            menuItems.forEach(item => {
                // Apply transition fade-out
                item.style.opacity = '0';
                item.style.transform = 'scale(0.95) translateY(10px)';
                
                setTimeout(() => {
                    if (category === 'all' || item.getAttribute('data-category') === category) {
                        item.style.display = 'block';
                        // Force reflow
                        item.offsetHeight;
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1) translateY(0)';
                    } else {
                        item.style.display = 'none';
                    }
                }, 300);
            });
        });
    });

    // --- 5. Active Section Indicator on Scroll ---
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', () => {
        let scrollY = window.pageYOffset;
        
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 120;
            const sectionId = current.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                document.querySelector(`.nav-menu a[href*=${sectionId}]`)?.classList.add('active');
            } else {
                document.querySelector(`.nav-menu a[href*=${sectionId}]`)?.classList.remove('active');
            }
        });
    });

    // --- 6. Scroll Reveal Animation (Intersection Observer) ---
    const revealElements = document.querySelectorAll('.reveal-element');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target); // Unobserve once animated
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // --- 7. Interactive Form Handlers ---
    
    // Reservation Form
    const resForm = document.getElementById('reservation-form');
    const formFeedback = document.getElementById('form-feedback');

    if (resForm && formFeedback) {
        resForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = resForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerText;
            
            // Submitting state
            submitBtn.disabled = true;
            submitBtn.innerText = 'Processing Reservation...';
            
            const name = document.getElementById('res-name').value;
            const date = document.getElementById('res-date').value;
            const time = document.getElementById('res-time').value;
            const guests = document.getElementById('res-guests').value;
            
            // Simulate API call
            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.innerText = originalBtnText;
                
                // Show success feedback
                formFeedback.innerText = `Thank you, ${name}! Your table for ${guests} on ${date} at ${time} has been successfully reserved. We will email/SMS confirmation details shortly.`;
                formFeedback.className = 'form-feedback success';
                
                // Reset form
                resForm.reset();
                
                // Hide message after 8 seconds
                setTimeout(() => {
                    formFeedback.style.display = 'none';
                }, 8000);
            }, 1800);
        });
    }

    // Newsletter Form
    const newsletterForm = document.getElementById('newsletter-form');
    const newsletterFeedback = document.getElementById('newsletter-feedback');

    if (newsletterForm && newsletterFeedback) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const emailInput = newsletterForm.querySelector('input[type="email"]');
            const submitBtn = newsletterForm.querySelector('button[type="submit"]');
            
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i>';
            
            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i>';
                
                newsletterFeedback.innerHTML = '<span style="color: #4CAF50;">Welcome to the Club! Check your inbox for 10% off.</span>';
                newsletterForm.reset();
                
                setTimeout(() => {
                    newsletterFeedback.innerHTML = '';
                }, 5000);
            }, 1200);
        });
    }
});
