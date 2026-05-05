document.addEventListener('DOMContentLoaded', () => {
    // Scroll progress for navbar
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(15, 98, 172, 0.9)';
            navbar.style.backdropFilter = 'blur(10px)';
            navbar.style.padding = '1.5rem 4rem';
        } else {
            navbar.style.background = 'transparent';
            navbar.style.backdropFilter = 'none';
            navbar.style.padding = '2rem 4rem';
        }
    });

    // Scroll to about section
    const scrollBtn = document.getElementById('scroll-to-about');
    if (scrollBtn) {
        scrollBtn.addEventListener('click', () => {
            document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
        });
    }

    // Scroll to contact section
    const contactBtn = document.querySelector('.contact-btn');
    if (contactBtn) {
        contactBtn.addEventListener('click', (e) => {
            e.preventDefault();
            document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
        });
    }

    // Stats counting animation
    const stats = document.querySelectorAll('.stat-number');
    const animateStats = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                const suffix = entry.target.getAttribute('data-suffix') || '';
                const duration = 2000; // 2 seconds for more visible effect
                const startTime = performance.now();
                
                const updateCount = (currentTime) => {
                    const elapsed = currentTime - startTime;
                    const progress = Math.min(elapsed / duration, 1);
                    
                    // Ease out cubic
                    const easeProgress = 1 - Math.pow(1 - progress, 3);
                    const currentCount = Math.floor(easeProgress * target);
                    
                    entry.target.innerText = currentCount + suffix;
                    
                    if (progress < 1) {
                        requestAnimationFrame(updateCount);
                    } else {
                        entry.target.innerText = target + suffix;
                    }
                };
                
                requestAnimationFrame(updateCount);
                observer.unobserve(entry.target);
            }
        });
    };

    const statsObserver = new IntersectionObserver(animateStats, {
        threshold: 0.2, // Trigger earlier
        rootMargin: '0px 0px -50px 0px'
    });

    stats.forEach(stat => statsObserver.observe(stat));

    // Button click flash effect
    const buttons = document.querySelectorAll('.contact-btn, .scroll-btn');
    buttons.forEach(btn => {
        btn.addEventListener('mousedown', () => {
            btn.style.transition = 'none';
            btn.style.boxShadow = '0 0 40px rgba(255, 255, 255, 0.8)';
            setTimeout(() => {
                btn.style.transition = 'all 0.3s ease';
                btn.style.boxShadow = '';
            }, 100);
        });
    });
});
