
document.addEventListener('DOMContentLoaded', () => {

    const hamburgerButton = document.getElementById('hamburger-button') || document.querySelector('.hamburger');
    const navMenu = document.querySelector('.main-nav');
    const navLinks = document.querySelectorAll('.main-nav a');

    if (hamburgerButton && navMenu) {
        hamburgerButton.addEventListener('click', () => {
            hamburgerButton.classList.toggle('is-active');
            navMenu.classList.toggle('is-active');
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburgerButton.classList.remove('is-active');
                navMenu.classList.remove('is-active');
            });
        });
    }

    const sliderContainer = document.querySelector('.slider-wrapper');
    
    if (sliderContainer) {
        const images = sliderContainer.querySelectorAll('.slider-image');
        const dots = sliderContainer.querySelectorAll('.slider-dot');
        let currentImageIndex = 0;
        let sliderInterval;

        const showImage = (index) => {
            images.forEach((img, i) => img.classList.toggle('active', i === index));
            dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
            currentImageIndex = index;
        };

        const nextImage = () => {
            const nextIndex = (currentImageIndex + 1) % images.length;
            showImage(nextIndex);
        };

        const startSlider = () => {
            clearInterval(sliderInterval);
            sliderInterval = setInterval(nextImage, 5000);
        };

        const stopSlider = () => {
            clearInterval(sliderInterval);
        };

        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                stopSlider();
                showImage(index);
                startSlider();
            });
        });

        if (images.length > 0) {
            showImage(0);
            startSlider();
        }
    }

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, {
        threshold: 0.1
    });

    document.querySelectorAll('section').forEach(section => {
        sectionObserver.observe(section);
    });

    const certCards = document.querySelectorAll('.cert-card');

    certCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = card.offsetWidth / 2;
            const centerY = card.offsetHeight / 2;

            const rotateX = ((y - centerY) / centerY) * -10; 
            const rotateY = ((x - centerX) / centerX) * 10;  

            card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'rotateX(0deg) rotateY(0deg)';
        });
    });



});
