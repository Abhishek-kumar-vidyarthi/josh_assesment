document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    for (let anchor of anchorLinks) {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                // Account for fixed header offset
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
                
                // Update active menu item
                document.querySelectorAll('.nav-menu a').forEach(link => {
                    link.classList.remove('active');
                });
                this.classList.add('active');
            }
        });
    }
    let autoScrollInterval;

    function startAutoScrollCarousel() {
        const wrapper = document.getElementById('recommendationWrapper');
        const cards = wrapper.querySelectorAll('.recommendation-card');
        if (!wrapper || cards.length === 0) return;

        let cardWidth = cards[0].offsetWidth + 30; // Adjust gap if different

        autoScrollInterval = setInterval(() => {
            // Scroll right
            wrapper.scrollBy({
                left: cardWidth,
                behavior: 'smooth'
            });

            // Loop back to start when near end
            if (Math.ceil(wrapper.scrollLeft + wrapper.clientWidth) >= wrapper.scrollWidth) {
                setTimeout(() => {
                    wrapper.scrollTo({ left: 0, behavior: 'instant' });
                }, 600); // Delay allows smooth scroll before reset
            }
        }, 3000); // Every 3 seconds
    }

    startAutoScrollCarousel();

    const wrapper = document.getElementById('recommendationWrapper');
    const dots = document.querySelectorAll('#sliderDots .dot');
    const cards = document.querySelectorAll('.recommendation-card');

    let currentIndex = 0;

    function updateActiveDot(index) {
        dots.forEach(dot => dot.classList.remove('active'));
        if (dots[index]) dots[index].classList.add('active');
    }

    // Scroll listener: Update dot when scrolling
    wrapper.addEventListener('scroll', () => {
        let scrollLeft = wrapper.scrollLeft;
        let cardWidth = cards[0].offsetWidth + 30; // 30px gap
        let index = Math.round(scrollLeft / cardWidth);
        updateActiveDot(index);
    });

    // Dot click: Scroll to corresponding card
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            let cardWidth = cards[0].offsetWidth + 30; // 30px gap
            wrapper.scrollTo({
                left: index * cardWidth,
                behavior: 'smooth'
            });
            updateActiveDot(index);
        });
    });

    // Update active menu based on scroll position
    window.addEventListener('scroll', function() {
        let currentSection = '';
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-menu a');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.pageYOffset >= sectionTop - 100) {
                currentSection = '#' + section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === currentSection) {
                link.classList.add('active');
            }
        });
    });
    
    // Mobile menu toggle
    const menuToggle = document.createElement('div');
    menuToggle.className = 'menu-toggle';
    menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
    
    const navContainer = document.querySelector('header .container');
    const navMenu = document.querySelector('.nav-menu');
    
    navContainer.appendChild(menuToggle);
    
    menuToggle.addEventListener('click', function() {
        navMenu.classList.toggle('show');
        
        if (navMenu.classList.contains('show')) {
            this.innerHTML = '<i class="fas fa-times"></i>';
        } else {
            this.innerHTML = '<i class="fas fa-bars"></i>';
        }
    });

    // Form submission handling
    const contactForm = document.querySelector('.contact-form form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();
            // Get form data
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;
            
            // In a real application, you would send this data to a server
            console.log('Form submitted:', { name, email, subject, message });
            
            // Show success message
            alert('Message sent successfully!');
            
            // Reset form
            contactForm.reset();
        });
    }
});