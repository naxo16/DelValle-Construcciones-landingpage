document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Logic
    const menuToggle = document.getElementById('menu-toggle');
    const mainNav = document.getElementById('main-nav');

    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            mainNav.classList.toggle('nav--active');
            
            // Toggle icon between menu and close
            if (mainNav.classList.contains('nav--active')) {
                menuToggle.textContent = 'close';
            } else {
                menuToggle.textContent = 'menu';
            }
        });

        // Close menu when a link is clicked
        const navLinks = mainNav.querySelectorAll('.nav__link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mainNav.classList.remove('nav--active');
                menuToggle.textContent = 'menu';
            });
        });
    }

    // Random Gallery Logic
    const galleryGrid = document.getElementById('random-gallery');
    if (galleryGrid) {
        // Generate 6 random unique indices between 1 and 20
        const indices = new Set();
        while(indices.size < 6) {
            indices.add(Math.floor(Math.random() * 20) + 1);
        }

        indices.forEach(index => {
            const imgPath = `img/${index}.jpg`;
            const wrapper = document.createElement('figure');
            wrapper.className = 'gallery__item';
            wrapper.innerHTML = `
                <img src="${imgPath}" alt="Proyecto ${index}" class="gallery__image" loading="lazy">
                <div class="gallery__overlay">
                    <span class="material-symbols-outlined">zoom_in</span>
                </div>
            `;
            wrapper.addEventListener('click', () => openLightbox(imgPath));
            galleryGrid.appendChild(wrapper);
        });
    }

    // Lightbox logic
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.getElementById('lightbox-close');

    function openLightbox(src) {
        if (lightbox && lightboxImg) {
            lightboxImg.src = src;
            lightbox.classList.add('lightbox--active');
            document.body.style.overflow = 'hidden'; // Prevent scrolling
        }
    }

    if (lightboxClose && lightbox) {
        lightboxClose.addEventListener('click', () => {
            lightbox.classList.remove('lightbox--active');
            document.body.style.overflow = '';
        });
        
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                lightbox.classList.remove('lightbox--active');
                document.body.style.overflow = '';
            }
        });
    }

    // Scroll Reveal Logic
    const revealElements = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && revealElements.length > 0) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            root: null,
            threshold: 0.15,
            rootMargin: "0px 0px -50px 0px"
        });

        revealElements.forEach(el => revealObserver.observe(el));
    } else {
        revealElements.forEach(el => el.classList.add('active'));
    }
});
