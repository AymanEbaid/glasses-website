// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }
    
    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
        if (!event.target.closest('.nav-menu') && !event.target.closest('.menu-toggle')) {
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
            }
        }
    });
    
    // Product Filter
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');
    
    if (filterButtons.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Remove active class from all buttons
                filterButtons.forEach(btn => btn.classList.remove('active'));
                
                // Add active class to clicked button
                this.classList.add('active');
                
                const filterValue = this.getAttribute('data-filter');
                
                // Show/hide products based on filter
                productCards.forEach(card => {
                    if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    }
    
    // Products Slider
    let currentSlide = 0;
    const productsSlider = document.querySelector('.products-slider');
    const prevBtn = document.querySelector('.featured-products .prev-btn');
    const nextBtn = document.querySelector('.featured-products .next-btn');
    
    if (productsSlider && prevBtn && nextBtn) {
        const productCards = productsSlider.querySelectorAll('.product-card');
        const totalSlides = productCards.length;
        
        // Function to update slider
        function updateSlider() {
            // Get screen width to determine how many cards to show
            const screenWidth = window.innerWidth;
            let cardsToShow = 4;
            
            if (screenWidth < 992) {
                cardsToShow = 2;
            }
            
            if (screenWidth < 768) {
                cardsToShow = 1;
            }
            
            // Hide all cards first
            productCards.forEach(card => {
                card.style.display = 'none';
            });
            
            // Show only the cards for current slide
            for (let i = currentSlide; i < currentSlide + cardsToShow; i++) {
                if (i < totalSlides) {
                    productCards[i].style.display = 'block';
                }
            }
        }
        
        // Initialize slider
        updateSlider();
        
        // Previous button click
        prevBtn.addEventListener('click', function() {
            currentSlide--;
            if (currentSlide < 0) {
                currentSlide = 0;
            }
            updateSlider();
        });
        
        // Next button click
        nextBtn.addEventListener('click', function() {
            const screenWidth = window.innerWidth;
            let cardsToShow = 4;
            
            if (screenWidth < 992) {
                cardsToShow = 2;
            }
            
            if (screenWidth < 768) {
                cardsToShow = 1;
            }
            
            currentSlide++;
            if (currentSlide > totalSlides - cardsToShow) {
                currentSlide = totalSlides - cardsToShow;
            }
            updateSlider();
        });
        
        // Update slider on window resize
        window.addEventListener('resize', updateSlider);
    }
    
    // Testimonials Slider
    let currentTestimonial = 0;
    const testimonialsSlider = document.querySelector('.testimonials-slider');
    const testimonialPrevBtn = document.querySelector('.testimonials .prev-btn');
    const testimonialNextBtn = document.querySelector('.testimonials .next-btn');
    
    if (testimonialsSlider && testimonialPrevBtn && testimonialNextBtn) {
        const testimonialCards = testimonialsSlider.querySelectorAll('.testimonial-card');
        const totalTestimonials = testimonialCards.length;
        
        // Function to update testimonials slider
        function updateTestimonialsSlider() {
            // Get screen width to determine how many cards to show
            const screenWidth = window.innerWidth;
            let cardsToShow = 3;
            
            if (screenWidth < 992) {
                cardsToShow = 1;
            }
            
            // Hide all cards first
            testimonialCards.forEach(card => {
                card.style.display = 'none';
            });
            
            // Show only the cards for current slide
            for (let i = currentTestimonial; i < currentTestimonial + cardsToShow; i++) {
                if (i < totalTestimonials) {
                    testimonialCards[i].style.display = 'block';
                }
            }
        }
        
        // Initialize testimonials slider
        updateTestimonialsSlider();
        
        // Previous button click
        testimonialPrevBtn.addEventListener('click', function() {
            currentTestimonial--;
            if (currentTestimonial < 0) {
                currentTestimonial = 0;
            }
            updateTestimonialsSlider();
        });
        
        // Next button click
        testimonialNextBtn.addEventListener('click', function() {
            const screenWidth = window.innerWidth;
            let cardsToShow = 3;
            
            if (screenWidth < 992) {
                cardsToShow = 1;
            }
            
            currentTestimonial++;
            if (currentTestimonial > totalTestimonials - cardsToShow) {
                currentTestimonial = totalTestimonials - cardsToShow;
            }
            updateTestimonialsSlider();
        });
        
        // Update testimonials slider on window resize
        window.addEventListener('resize', updateTestimonialsSlider);
    }
    
    // Back to Top Button
    const backToTopBtn = document.getElementById('backToTop');
    
    if (backToTopBtn) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                backToTopBtn.classList.add('active');
            } else {
                backToTopBtn.classList.remove('active');
            }
        });
        
        backToTopBtn.addEventListener('click', function(e) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // Form Submission
    const contactForm = document.getElementById('contact-form');
    const eyeExamForm = document.getElementById('eye-exam-form');
    const newsletterForm = document.getElementById('newsletter-form');
    
    // Contact Form
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('تم إرسال رسالتك بنجاح. سنتواصل معك قريباً.');
            contactForm.reset();
        });
    }
    
    // Eye Exam Form
    if (eyeExamForm) {
        eyeExamForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('تم حجز موعدك بنجاح. سنتواصل معك لتأكيد الموعد.');
            eyeExamForm.reset();
        });
    }
    
    // Newsletter Form
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('تم الاشتراك في النشرة البريدية بنجاح.');
            newsletterForm.reset();
        });
    }
    
    // Add to Cart Buttons
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    
    if (addToCartButtons.length > 0) {
        addToCartButtons.forEach(button => {
            button.addEventListener('click', function() {
                const productName = this.closest('.product-card').querySelector('h3').textContent;
                alert(`تم إضافة ${productName} إلى سلة التسوق.`);
            });
        });
    }
    
    // Quick View Buttons
    const quickViewButtons = document.querySelectorAll('.quick-view');
    
    if (quickViewButtons.length > 0) {
        quickViewButtons.forEach(button => {
            button.addEventListener('click', function() {
                const productName = this.closest('.product-card').querySelector('h3').textContent;
                alert(`عرض سريع لـ ${productName}`);
            });
        });
    }
    
    // Smooth Scrolling for Navigation Links
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    if (navLinks.length > 0) {
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                // Only if the link has a hash
                if (this.hash !== '') {
                    e.preventDefault();
                    
                    const hash = this.hash;
                    const targetElement = document.querySelector(hash);
                    
                    if (targetElement) {
                        // Close mobile menu if open
                        if (navMenu.classList.contains('active')) {
                            navMenu.classList.remove('active');
                        }
                        
                        // Scroll to the element
                        window.scrollTo({
                            top: targetElement.offsetTop - 100,
                            behavior: 'smooth'
                        });
                        
                        // Update active link
                        navLinks.forEach(link => link.classList.remove('active'));
                        this.classList.add('active');
                    }
                }
            });
        });
    }
    
    // Update active navigation link on scroll
    window.addEventListener('scroll', function() {
        const scrollPosition = window.scrollY;
        
        // Get all sections
        const sections = document.querySelectorAll('section[id]');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
});