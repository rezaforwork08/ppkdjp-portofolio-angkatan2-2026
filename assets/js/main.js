document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // 1. Unified Persistent Dark Mode System
    // ----------------------------------------------------
    const initDarkMode = () => {
        const toggleBtn = document.querySelector('[data-theme-toggle]');
        if (!toggleBtn) return;
        
        const setDarkMode = (isDark) => {
            if (isDark) {
                document.documentElement.classList.add('dark');
                document.documentElement.classList.remove('light');
                toggleBtn.innerHTML = '<span class="material-symbols-outlined">light_mode</span>';
                localStorage.setItem('theme', 'dark');
            } else {
                document.documentElement.classList.add('light');
                document.documentElement.classList.remove('dark');
                toggleBtn.innerHTML = '<span class="material-symbols-outlined">dark_mode</span>';
                localStorage.setItem('theme', 'light');
            }
        };

        const savedTheme = localStorage.getItem('theme');
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        
        if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
            setDarkMode(true);
        } else {
            setDarkMode(false);
        }

        toggleBtn.addEventListener('click', () => {
            const isCurrentlyDark = document.documentElement.classList.contains('dark');
            setDarkMode(!isCurrentlyDark);
        });
    };

    // ----------------------------------------------------
    // 2. Scroll Progress & Header Micro-interactions
    // ----------------------------------------------------
    const initScrollEffects = () => {
        const header = document.querySelector('header');
        const progressBar = document.getElementById('scroll-progress');
        
        window.addEventListener('scroll', () => {
            const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            
            if (progressBar && height > 0) {
                const scrolled = (winScroll / height) * 100;
                progressBar.style.width = scrolled + "%";
            }
            
            if (header) {
                if (winScroll > 20) {
                    header.classList.add('py-2', 'shadow-md');
                    header.classList.remove('py-4', 'shadow-sm');
                } else {
                    header.classList.add('py-4', 'shadow-sm');
                    header.classList.remove('py-2', 'shadow-md');
                }
            }
        });
    };

    // ----------------------------------------------------
    // 3. Dynamic Scroll Reveal (Intersection Observer)
    // ----------------------------------------------------
    const initScrollReveal = () => {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-fade-up');
                    entry.target.classList.remove('opacity-0', 'translate-y-10', 'translate-y-[40px]');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        const revealElements = document.querySelectorAll('.glass-card, section > div, .project-card, .timeline-line > div');
        revealElements.forEach(el => {
            if (!el.classList.contains('animate-fade-up')) {
                el.classList.add('opacity-0', 'transition-all', 'duration-700');
                observer.observe(el);
            }
        });
    };

    // ----------------------------------------------------
    // 4. Dynamic Active Navigation Highlighter
    // ----------------------------------------------------
    const highlightActiveNav = () => {
        const currentPath = window.location.pathname;
        const page = currentPath.split('/').pop() || 'index.html';
        
        const navLinks = document.querySelectorAll('header nav a, header div a, footer nav a, footer div a');
        
        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (!href) return;
            
            const linkPage = href.split('/').pop();
            
            if (page === linkPage) {
                link.classList.remove('text-secondary', 'dark:text-secondary-fixed-dim', 'hover:text-primary', 'dark:hover:text-primary-fixed');
                link.classList.add('text-primary', 'dark:text-primary-fixed', 'border-b-2', 'border-primary', 'dark:border-primary-fixed', 'pb-1', 'font-bold');
            } else {
                if (link.closest('nav') && !link.closest('footer')) {
                    link.classList.add('text-secondary', 'dark:text-secondary-fixed-dim', 'hover:text-primary', 'dark:hover:text-primary-fixed', 'transition-colors');
                    link.classList.remove('text-primary', 'dark:text-primary-fixed', 'border-b-2', 'border-primary', 'dark:border-primary-fixed', 'pb-1', 'font-bold');
                }
            }
        });
    };

    // ----------------------------------------------------
    // 5. Responsive Mobile Menu Drawer
    // ----------------------------------------------------
    const initMobileMenu = () => {
        const btn = document.getElementById('mobile-menu-btn');
        const drawer = document.getElementById('mobile-menu-drawer');
        if (!btn || !drawer) return;
        
        btn.addEventListener('click', () => {
            drawer.classList.toggle('hidden');
        });

        // Close drawer when a link is clicked
        const drawerLinks = drawer.querySelectorAll('a');
        drawerLinks.forEach(link => {
            link.addEventListener('click', () => {
                drawer.classList.add('hidden');
            });
        });
    };

    // Initialize all components
    initDarkMode();
    initScrollEffects();
    initScrollReveal();
    highlightActiveNav();
    initMobileMenu();
});
