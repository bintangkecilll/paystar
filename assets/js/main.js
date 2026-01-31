// ========================
// PAY STAR - Main JavaScript
// ========================

document.addEventListener('DOMContentLoaded', function() {
    // Initialize AOS Animation
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-out-cubic',
            once: true,
            offset: 50
        });
    }

    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    function handleNavbarScroll() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    }

    window.addEventListener('scroll', handleNavbarScroll);

    // Mobile Menu Toggle
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });

        // Close menu when clicking on a link
        const navLinks = navMenu.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                const parent = this.closest('.nav-item');
                if (parent && parent.classList.contains('dropdown')) {
                    if (window.innerWidth <= 1024) {
                        e.preventDefault();
                        parent.classList.toggle('active');
                    }
                } else {
                    navToggle.classList.remove('active');
                    navMenu.classList.remove('active');
                    document.body.style.overflow = '';
                }
            });
        });
    }

    // Scroll to Top Button
    const scrollTopBtn = document.getElementById('scrollTop');

    function handleScrollTopVisibility() {
        if (window.pageYOffset > 300) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    }

    if (scrollTopBtn) {
        window.addEventListener('scroll', handleScrollTopVisibility);
        
        scrollTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Smooth Scroll for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const offsetTop = target.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Form Submissions
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]');
            if (email && email.value) {
                alert('Terima kasih! Email Anda telah terdaftar: ' + email.value);
                email.value = '';
            }
        });
    });

    // Testimonial Slider (Basic)
    const testimonialNav = document.querySelectorAll('.testimonial-nav button');
    if (testimonialNav.length > 0) {
        testimonialNav.forEach(btn => {
            btn.addEventListener('click', function() {
                // Add testimonial slider logic here if needed
                console.log('Testimonial navigation clicked');
            });
        });
    }

    // Counter Animation for Stats
    function animateCounter(element, target, duration = 2000) {
        let start = 0;
        const increment = target / (duration / 16);
        
        function updateCounter() {
            start += increment;
            if (start < target) {
                element.textContent = Math.floor(start) + '+';
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target + '+';
            }
        }
        
        updateCounter();
    }

    // Intersection Observer for Stats
    const statsSection = document.getElementById('stats');
    if (statsSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const statCards = entry.target.querySelectorAll('.stat-card h3');
                    statCards.forEach(card => {
                        const value = parseInt(card.textContent);
                        if (!isNaN(value)) {
                            animateCounter(card, value);
                        }
                    });
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(statsSection);
    }

    // Lazy Loading Images
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                    }
                    observer.unobserve(img);
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }

    // Add loading class removal
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
    });
});

// Table of Contents Generator for Blog Posts
function generateTOC() {
    const article = document.querySelector('.article-content');
    const toc = document.getElementById('toc-list');
    
    if (!article || !toc) return;
    
    const headings = article.querySelectorAll('h2, h3');
    
    headings.forEach((heading, index) => {
        const id = 'heading-' + index;
        heading.id = id;
        
        const li = document.createElement('li');
        li.className = heading.tagName.toLowerCase() === 'h3' ? 'toc-h3' : 'toc-h2';
        
        const a = document.createElement('a');
        a.href = '#' + id;
        a.textContent = heading.textContent;
        
        li.appendChild(a);
        toc.appendChild(li);
    });
}

// TOC Toggle
function toggleTOC() {
    const tocContent = document.getElementById('toc-content');
    const tocToggle = document.getElementById('toc-toggle');
    
    if (tocContent && tocToggle) {
        tocContent.classList.toggle('collapsed');
        tocToggle.classList.toggle('rotated');
    }
}

// Share Functions
function shareToFacebook(url, title) {
    window.open('https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url), '_blank', 'width=600,height=400');
}

function shareToTwitter(url, title) {
    window.open('https://twitter.com/intent/tweet?url=' + encodeURIComponent(url) + '&text=' + encodeURIComponent(title), '_blank', 'width=600,height=400');
}

function shareToLinkedIn(url, title) {
    window.open('https://www.linkedin.com/shareArticle?mini=true&url=' + encodeURIComponent(url) + '&title=' + encodeURIComponent(title), '_blank', 'width=600,height=400');
}

function shareToWhatsApp(url, title) {
    window.open('https://wa.me/?text=' + encodeURIComponent(title + ' ' + url), '_blank');
}

function copyLink(url) {
    navigator.clipboard.writeText(url).then(() => {
        alert('Link berhasil disalin!');
    });
}
