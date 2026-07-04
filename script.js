document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. FLOATING HEADER SCROLL EFFECT
       ========================================================================== */
    const navbarHeader = document.getElementById('navbar-header');
    
    const handleScroll = () => {
        if (window.scrollY > 50) {
            navbarHeader.classList.add('scrolled');
        } else {
            navbarHeader.classList.remove('scrolled');
        }
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Run initially in case of page reload halfway down the page


    /* ==========================================================================
       2. RESPONSIVE MOBILE MENU
       ========================================================================== */
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navbarLinks = document.getElementById('navbar-links');
    const navLinks = document.querySelectorAll('.nav-link');
    
    const toggleMenu = () => {
        mobileMenuBtn.classList.toggle('active');
        navbarLinks.classList.toggle('active');
    };
    
    mobileMenuBtn.addEventListener('click', toggleMenu);
    
    // Close mobile menu when clicking any nav link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navbarLinks.classList.contains('active')) {
                toggleMenu();
            }
        });
    });


    /* ==========================================================================
       3. HERO TYPING ANIMATION
       ========================================================================== */
    const dynamicTextSpan = document.getElementById('dynamic-text');
    const words = ["Software Engineer", "Java & Spring Boot Developer", "DSA Problem Solver"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;
    
    const typeEffect = () => {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            // Delete characters
            dynamicTextSpan.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Deleting is faster
        } else {
            // Type characters
            dynamicTextSpan.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }
        
        // Handling transition points
        if (!isDeleting && charIndex === currentWord.length) {
            // Word fully typed, pause before deleting
            isDeleting = true;
            typingSpeed = 2000; // Pause duration
        } else if (isDeleting && charIndex === 0) {
            // Word fully deleted, move to the next word
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typingSpeed = 500; // Small delay before typing next word
        }
        
        setTimeout(typeEffect, typingSpeed);
    };
    
    // Start typing cycle
    if (dynamicTextSpan) {
        setTimeout(typeEffect, 1000);
    }


    /* ==========================================================================
       4. ACTIVE NAVIGATION LINK ON SCROLL
       ========================================================================== */
    const sections = document.querySelectorAll('section');
    
    const activeMenuOnScroll = () => {
        let scrollY = window.scrollY;
        
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 120; // offset navbar height
            const sectionId = current.getAttribute('id');
            
            // If scroll coordinates are within the current section bounding limits
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                document.querySelector(`.navbar-links a[href*=${sectionId}]`)?.classList.add('active');
            } else {
                document.querySelector(`.navbar-links a[href*=${sectionId}]`)?.classList.remove('active');
            }
        });
    };
    
    window.addEventListener('scroll', activeMenuOnScroll);


    /* ==========================================================================
       5. PROJECT GRID INTERACTIVE FILTER
       ========================================================================== */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Deactivate other buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            const filterValue = button.getAttribute('data-filter');
            
            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    card.classList.remove('hide');
                    // Add micro-animation fade effect
                    card.style.opacity = '0';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    card.classList.add('hide');
                }
            });
        });
    });


    /* ==========================================================================
       6. MOCK CONTACT FORM SUBMISSION
       ========================================================================== */
    const contactForm = document.getElementById('contact-form');
    const formFeedback = document.getElementById('form-feedback');
    const submitBtn = document.getElementById('form-submit-btn');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Show sending state
            submitBtn.disabled = true;
            submitBtn.innerHTML = `Sending... <i class="fa-solid fa-spinner fa-spin"></i>`;
            formFeedback.textContent = '';
            formFeedback.className = 'form-feedback';
            
            // Extract values
            const name = document.getElementById('form-name').value;
            const email = document.getElementById('form-email').value;
            
            // Mock network call with timeout
            setTimeout(() => {
                // Success message
                formFeedback.textContent = `Thank you, ${name}! Your message has been sent successfully. I will get back to you at ${email} shortly.`;
                formFeedback.classList.add('success');
                
                // Reset form elements
                contactForm.reset();
                
                // Restore button
                submitBtn.disabled = false;
                submitBtn.innerHTML = `Send Message <i class="fa-regular fa-paper-plane"></i>`;
                
                // Clear success message after 8 seconds
                setTimeout(() => {
                    formFeedback.textContent = '';
                    formFeedback.className = 'form-feedback';
                }, 8000);
                
            }, 1500);
        });
    }
});
