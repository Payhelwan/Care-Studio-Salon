/**
 * CARE MAKEUP STUDIO & SALON - INTERACTION CONTROLLER
 */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. STICKY HEADER & BACK-TO-TOP BUTTON
       ========================================================================== */
    const header = document.getElementById('main-header');
    const backToTopBtn = document.getElementById('back-to-top-btn');

    window.addEventListener('scroll', () => {
        const scrollPos = window.scrollY;

        // Sticky Header transition
        if (scrollPos > 50) {
            header.classList.remove('header-transparent');
            header.classList.add('header-scrolled');
        } else {
            header.classList.remove('header-scrolled');
            header.classList.add('header-transparent');
        }

        // Back-to-top button visibility
        if (scrollPos > 400) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });


    /* ==========================================================================
       2. MOBILE NAVIGATION DRAWER
       ========================================================================== */
    const menuToggleBtn = document.getElementById('menu-toggle-btn');
    const navMenuContainer = document.getElementById('nav-menu-container');
    const navLinks = document.querySelectorAll('.nav-link');

    const toggleMenu = () => {
        menuToggleBtn.classList.toggle('open');
        navMenuContainer.classList.toggle('open');
        document.body.classList.toggle('no-scroll');
    };

    const closeMenu = () => {
        menuToggleBtn.classList.remove('open');
        navMenuContainer.classList.remove('open');
        document.body.classList.remove('no-scroll');
    };

    menuToggleBtn.addEventListener('click', toggleMenu);

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            closeMenu();
            
            // Highlight active link manually if needed, 
            // though scrollspy handles this dynamically too.
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });


    /* ==========================================================================
       3. SERVICES TAB SWITCHER
       ========================================================================== */
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');

            // Deactivate current active states
            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanes.forEach(p => p.classList.remove('active'));

            // Activate target states
            btn.classList.add('active');
            const targetPane = document.getElementById(`tab-pane-${targetTab}`);
            if (targetPane) {
                targetPane.classList.add('active');
            }
        });
    });


    /* ==========================================================================
       4. PORTFOLIO GALLERY CATEGORY FILTER
       ========================================================================== */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryCards = document.querySelectorAll('.gallery-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const category = btn.getAttribute('data-filter');

            // Set active class on buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            galleryCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                
                // Add fade out animation first, then toggle display
                card.style.opacity = '0';
                card.style.transform = 'scale(0.95) translateY(10px)';
                
                setTimeout(() => {
                    if (category === 'all' || cardCategory === category) {
                        card.style.display = 'block';
                        // Trigger reflow to restart transition
                        card.offsetHeight; 
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1) translateY(0)';
                    } else {
                        card.style.display = 'none';
                    }
                }, 300);
            });
        });
    });


    /* ==========================================================================
       5. GOOGLE REVIEWS SLIDER (TESTIMONIALS)
       ========================================================================== */
    const slides = document.querySelectorAll('.review-slide');
    const prevBtn = document.getElementById('reviews-prev-btn');
    const nextBtn = document.getElementById('reviews-next-btn');
    const indicatorDots = document.querySelectorAll('.indicator-dot');
    
    let currentSlide = 0;
    let slideTimer;

    const showSlide = (index) => {
        // Handle boundary wrap-around
        if (index >= slides.length) {
            currentSlide = 0;
        } else if (index < 0) {
            currentSlide = slides.length - 1;
        } else {
            currentSlide = index;
        }

        // Toggle classes on slides
        slides.forEach((slide, i) => {
            if (i === currentSlide) {
                slide.classList.add('active');
            } else {
                slide.classList.remove('active');
            }
        });

        // Toggle classes on indicator dots
        indicatorDots.forEach((dot, i) => {
            if (i === currentSlide) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    };

    const startSlideTimer = () => {
        clearInterval(slideTimer);
        slideTimer = setInterval(() => {
            showSlide(currentSlide + 1);
        }, 6000); // Shift reviews every 6 seconds
    };

    // Navigation events
    prevBtn.addEventListener('click', () => {
        showSlide(currentSlide - 1);
        startSlideTimer(); // Reset auto-play timer on manual interaction
    });

    nextBtn.addEventListener('click', () => {
        showSlide(currentSlide + 1);
        startSlideTimer(); // Reset auto-play timer on manual interaction
    });

    // Indicator Dot clicks
    indicatorDots.forEach(dot => {
        dot.addEventListener('click', () => {
            const slideIndex = parseInt(dot.getAttribute('data-slide'), 10);
            showSlide(slideIndex);
            startSlideTimer();
        });
    });

    // Initialize auto-play
    startSlideTimer();


    /* ==========================================================================
       6. INTERACTIVE BOOKING FORM (WHATSAPP INTEGRATION)
       ========================================================================== */
    const bookingForm = document.getElementById('booking-form');
    const bookingSubmitBtn = document.getElementById('booking-submit-btn');

    // Pre-fill date input with tomorrow's date by default
    const dateInput = document.getElementById('booking-date');
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const year = tomorrow.getFullYear();
    const month = String(tomorrow.getMonth() + 1).padStart(2, '0');
    const day = String(tomorrow.getDate()).padStart(2, '0');
    dateInput.value = `${year}-${month}-${day}`;
    dateInput.min = `${year}-${month}-${day}`; // Restrict picking past dates

    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevent standard page reload

        const name = document.getElementById('booking-name').value.trim();
        const phone = document.getElementById('booking-phone').value.trim();
        const service = document.getElementById('booking-service').value;
        const date = document.getElementById('booking-date').value;
        const timeSlot = document.getElementById('booking-time').value;
        const message = document.getElementById('booking-message').value.trim();

        if (!name || !phone || !service || !date || !timeSlot) {
            alert('Please fill out all required fields marked with *');
            return;
        }

        // Construct the WhatsApp Message body
        const storePhone = '919695144400'; // Care Makeup Studio WhatsApp number (with country code 91)
        let textMsg = `✨ *Care Makeup Studio & Salon - Appointment Request* ✨\n\n`;
        textMsg += `👤 *Client Name:* ${name}\n`;
        textMsg += `📞 *Phone:* ${phone}\n`;
        textMsg += `💆‍♀️ *Service Requested:* ${service}\n`;
        textMsg += `📅 *Date:* ${date}\n`;
        textMsg += `⏰ *Preferred Slot:* ${timeSlot}\n`;
        
        if (message) {
            textMsg += `📝 *Notes:* ${message}\n`;
        }
        
        textMsg += `\n_Please confirm if this slot is available._`;

        // Format message for URI query parameter
        const encodedMsg = encodeURIComponent(textMsg);
        const waLink = `https://wa.me/${storePhone}?text=${encodedMsg}`;

        // Feedback overlay on button
        bookingSubmitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin btn-booking-icon"></i> Redirecting to WhatsApp...';
        bookingSubmitBtn.style.opacity = '0.85';
        bookingSubmitBtn.style.pointerEvents = 'none';

        setTimeout(() => {
            window.open(waLink, '_blank');
            // Restore button state
            bookingSubmitBtn.innerHTML = '<i class="fa-brands fa-whatsapp btn-booking-icon"></i> Request via WhatsApp';
            bookingSubmitBtn.style.opacity = '1';
            bookingSubmitBtn.style.pointerEvents = 'auto';
        }, 1200);
    });


    /* ==========================================================================
       7. SCROLL REVEAL (INTERSECTION OBSERVER)
       ========================================================================== */
    const revealElements = document.querySelectorAll('.scroll-reveal');

    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('reveal');
                    observer.unobserve(entry.target); // Reveal only once
                }
            });
        }, {
            threshold: 0.1, // Trigger when 10% of the element is visible
            rootMargin: '0px 0px -50px 0px' // Offset trigger point slightly from screen bottom
        });

        revealElements.forEach(el => {
            revealObserver.observe(el);
        });
    } else {
        // Fallback for older browsers
        revealElements.forEach(el => el.classList.add('reveal'));
    }


    /* ==========================================================================
       8. SCROLLSPY (ACTIVE LINK ON SCROLL)
       ========================================================================== */
    const sections = document.querySelectorAll('section');
    
    window.addEventListener('scroll', () => {
        let currentSectionId = 'home';
        const scrollPosition = window.scrollY + 200; // Offset for sticky header

        sections.forEach(sec => {
            const secTop = sec.offsetTop;
            const secHeight = sec.offsetHeight;
            const secId = sec.getAttribute('id');

            if (scrollPosition >= secTop && scrollPosition < secTop + secHeight) {
                currentSectionId = secId;
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });

});
