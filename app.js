document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Mobile Menu Toggle ---
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });

        // Close when a link is clicked
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
    }

    // --- 2. Menu Item Filtering ---
    const filterButtons = document.querySelectorAll('.filter-btn');
    const menuCards = document.querySelectorAll('.menu-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const category = btn.getAttribute('data-category');

            menuCards.forEach(card => {
                if (category === 'all' || card.getAttribute('data-category') === category) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // --- 3. Flat Booking Form Handler ---
    const bookingForm = document.getElementById('flat-booking-form');
    const feedback = document.getElementById('booking-feedback');

    if (bookingForm && feedback) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = bookingForm.querySelector('button[type="submit"]');
            const origText = submitBtn.innerText;
            
            submitBtn.disabled = true;
            submitBtn.innerText = 'Confirming...';

            const name = document.getElementById('book-name').value;
            const date = document.getElementById('book-date').value;
            const time = document.getElementById('book-time').value;

            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.innerText = origText;

                feedback.innerText = `Thanks ${name}. Your table is confirmed for ${date} at ${time}.`;
                feedback.className = 'booking-feedback success';
                bookingForm.reset();

                setTimeout(() => {
                    feedback.style.display = 'none';
                }, 6000);
            }, 1000);
        });
    }
});
