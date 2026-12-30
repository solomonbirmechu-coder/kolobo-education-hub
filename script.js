document.addEventListener('DOMContentLoaded', () {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    const themeIcon = themeToggle.querySelector('i');
    const langCards = document.querySelectorAll('.lang-card');
    const startBtnText = document.getElementById('start-btn-text');
    const startBtn = document.getElementById('start-btn');

    let currentLang = 'om';

    // Dark & Light Mode Switch
    themeToggle.addEventListener('click', () => {
        body.classList.toggle('light-mode');
        if (body.classList.contains('light-mode')) {
            themeIcon.classList.replace('fa-sun', 'fa-moon');
        } else {
            themeIcon.classList.replace('fa-moon', 'fa-sun');
        }
    });

    // Language Selection Logic
    const buttonTexts = {
        om: 'Jalqabi (Afaan Oromoo)',
        am: 'ጀምር (አማርኛ)',
        en: 'Get Started (English)'
    };

    langCards.forEach(card => {
        card.addEventListener('click', () => {
            // Remove selected from all
            langCards.forEach(c => {
                c.classList.remove('selected');
                c.querySelector('.check-icon').classList.replace('fa-check-circle', 'fa-circle');
                c.querySelector('.check-icon').classList.replace('fas', 'far');
            });

            // Add selected to clicked
            card.classList.add('selected');
            const icon = card.querySelector('.check-icon');
            icon.classList.replace('far', 'fas');
            icon.classList.replace('fa-circle', 'fa-check-circle');

            currentLang = card.getAttribute('data-lang');
            startBtnText.textContent = buttonTexts[currentLang];
        });
    });

    // Start Button Action (Step 2 irratti gara Home Dashboard geessa)
    startBtn.addEventListener('click', () => {
        alert(`Baga Nagaan Dhuftan! Afaan filattan: ${currentLang.toUpperCase()}. Amma gara Step 2 (Home Dashboard) darbina!`);
    });
});
