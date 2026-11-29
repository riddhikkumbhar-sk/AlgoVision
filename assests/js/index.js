       // Mobile Menu Toggle Functionality
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navLinks = document.getElementById('navLinks');
    
    if (mobileMenuToggle && navLinks) {
        mobileMenuToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            navLinks.classList.toggle('active');
            mobileMenuToggle.classList.toggle('active');
        });
        
        // Close menu when clicking on a link
        const navLinksItems = navLinks.querySelectorAll('a');
        navLinksItems.forEach(link => {
            link.addEventListener('click', function() {
                navLinks.classList.remove('active');
                mobileMenuToggle.classList.remove('active');
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!navLinks.contains(event.target) && !mobileMenuToggle.contains(event.target)) {
                navLinks.classList.remove('active');
                mobileMenuToggle.classList.remove('active');
            }
        });
        
        // Close menu on escape key
        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape') {
                navLinks.classList.remove('active');
                mobileMenuToggle.classList.remove('active');
            }
        });
    }
});

// Add responsive styles for mobile menu
const mobileMenuStyles = `
    @media (max-width: 768px) {
        .mobile-menu-toggle {
            display: flex;
        }
        
        .nav-links {
            position: fixed;
            top: 80px;
            left: 0;
            width: 100%;
            background: rgba(15, 23, 42, 0.98);
            backdrop-filter: blur(20px);
            flex-direction: column;
            padding: 2rem 0;
            border-top: 1px solid var(--border-color);
            transform: translateY(-100%);
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            z-index: 999;
        }
        
        .nav-links.active {
            transform: translateY(0);
            opacity: 1;
            visibility: visible;
        }
        
        .nav-links li {
            width: 100%;
            text-align: center;
        }
        
        .nav-links a {
            display: block;
            width: 100%;
            padding: 1rem 2rem;
            border-radius: 0;
            border-bottom: 1px solid var(--border-color);
        }
        
        .nav-links a:hover {
            background: rgba(6, 182, 212, 0.1);
            transform: none;
        }
        
        .nav-links a::after {
            display: none;
        }
        
        .login-btn {
            margin: 1rem auto;
            width: 200px;
        }
    }
    
    @media (max-width: 480px) {
        .nav-links {
            top: 70px;
        }
    }
`;

// Inject the styles
const styleSheet = document.createElement('style');
styleSheet.textContent = mobileMenuStyles;
document.head.appendChild(styleSheet);
       // Slider functionality
        let currentSlideIndex = 0;
        const slides = document.querySelectorAll('.slide');
        const totalSlides = slides.length;

        function showSlide(index) {
            const wrapper = document.getElementById('sliderWrapper');
            if (wrapper) {
                wrapper.style.transform = `translateX(-${index * 100}%)`;
                
                // Update dots
                const dots = document.querySelectorAll('.dot');
                dots.forEach(dot => dot.classList.remove('active'));
                if (dots[index]) {
                    dots[index].classList.add('active');
                }
            }
        }

        function changeSlide(direction) {
            currentSlideIndex += direction;
            
            if (currentSlideIndex >= totalSlides) {
                currentSlideIndex = 0;
            } else if (currentSlideIndex < 0) {
                currentSlideIndex = totalSlides - 1;
            }
            
            showSlide(currentSlideIndex);
        }

        function currentSlide(index) {
            currentSlideIndex = index - 1;
            showSlide(currentSlideIndex);
        }

        // Auto-slide functionality
        function autoSlide() {
            changeSlide(1);
        }

        // Start auto-sliding
        let slideInterval = setInterval(autoSlide, 4000);

        // Pause auto-slide on hover
        const sliderContainer = document.querySelector('.slider-container');
        if (sliderContainer) {
            sliderContainer.addEventListener('mouseenter', () => {
                clearInterval(slideInterval);
            });
            
            sliderContainer.addEventListener('mouseleave', () => {
                slideInterval = setInterval(autoSlide, 4000);
            });
        }

        // Data structure visualization function
        function showDataStructure(type) {
            console.log(`Showing ${type} visualization`);
            
            switch(type) {
                case 'array':
                    alert('Array visualization coming soon!');
                    break;
                case 'linkedlist':
                    alert('Linked List visualization coming soon!');
                    break;
                case 'stack':
                    window.location.href = './stackPushPop.html';
                    break;
                case 'queue':
                    alert('Queue visualization coming soon!');
                    break;
                case 'tree':
                    alert('Binary Tree visualization coming soon!');
                    break;
                case 'graph':
                    alert('Graph visualization coming soon!');
                    break;
                default:
                    alert('Visualization coming soon!');
            }
        }

        // Scroll animation observer
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const delay = entry.target.dataset.delay || 0;
                    setTimeout(() => {
                        entry.target.classList.add('animate');
                    }, delay);
                }
            });
        }, observerOptions);

        // Observe all scroll-animate elements
        document.addEventListener('DOMContentLoaded', () => {
            const animateElements = document.querySelectorAll('.scroll-animate');
            animateElements.forEach(el => observer.observe(el));
        });

        // Header scroll effect
        window.addEventListener('scroll', () => {
            const header = document.querySelector('header');
            if (window.scrollY > 100) {
                header.style.background = 'rgba(15, 23, 42, 0.98)';
                header.style.backdropFilter = 'blur(25px)';
            } else {
                header.style.background = 'rgba(15, 23, 42, 0.95)';
                header.style.backdropFilter = 'blur(20px)';
            }
        });

        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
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

        // Profile dropdown functionality
        const profileButton = document.getElementById('profileButton');
        const dropdownContent = document.querySelector('.dropdown-content');

        if (profileButton && dropdownContent) {
            profileButton.addEventListener('click', (e) => {
                e.stopPropagation();
                dropdownContent.style.display = dropdownContent.style.display === 'block' ? 'none' : 'block';
            });
            
            // Close dropdown when clicking outside
            document.addEventListener('click', () => {
                dropdownContent.style.display = 'none';
            });
        }

        // Add loading animation for data structure cards
        document.querySelectorAll('.ds-card').forEach(card => {
            card.addEventListener('mouseenter', () => {
                const visual = card.querySelector('.ds-visual');
                if (visual) {
                    visual.style.transform = 'scale(1.1) rotate(5deg)';
                }
            });
            
            card.addEventListener('mouseleave', () => {
                const visual = card.querySelector('.ds-visual');
                if (visual) {
                    visual.style.transform = 'scale(1) rotate(0deg)';
                }
            });
        });

        // Animate complexity indicators
        document.querySelectorAll('.time-complexity').forEach(complexity => {
            complexity.addEventListener('mouseenter', () => {
                complexity.style.transform = 'scale(1.1)';
            });
            
            complexity.addEventListener('mouseleave', () => {
                complexity.style.transform = 'scale(1)';
            });
        });

        // Feature timeline animation enhancements
        const featureItems = document.querySelectorAll('.feature-item');
        featureItems.forEach((item, index) => {
            item.style.setProperty('--delay', `${index * 200}ms`);
        });

        // Dynamic background patterns
        function createFloatingElements() {
            const codeElements = document.getElementById('codeElements');
            if (!codeElements) return;
            
            const codeSnippets = [
                'function()', 'if(condition)', 'for(i=0)', 'array[i]', 'node.next', 
                'push()', 'pop()', 'O(log n)', 'O(n)', 'Binary Search', 'Quick Sort'
            ];
            
            setInterval(() => {
                if (codeElements.children.length < 5) {
                    const element = document.createElement('div');
                    element.className = 'code-element';
                    element.textContent = codeSnippets[Math.floor(Math.random() * codeSnippets.length)];
                    element.style.left = Math.random() * 100 + '%';
                    element.style.animationDuration = (15 + Math.random() * 10) + 's';
                    codeElements.appendChild(element);
                    
                    // Remove element after animation
                    setTimeout(() => {
                        if (element.parentNode) {
                            element.parentNode.removeChild(element);
                        }
                    }, 25000);
                }
            }, 3000);
        }

        // Initialize floating elements
        document.addEventListener('DOMContentLoaded', createFloatingElements);

        // Click effect for buttons
        document.querySelectorAll('.click-effect').forEach(button => {
            button.addEventListener('click', function() {
                this.classList.add('clicked');
                setTimeout(() => {
                    this.classList.remove('clicked');
                }, 300);
            });
        });

