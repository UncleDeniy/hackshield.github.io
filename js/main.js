
document.addEventListener('DOMContentLoaded', function() {
    const savedTheme = localStorage.getItem('theme') || 
        (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', savedTheme);


    const savedLang = localStorage.getItem('language') || 
        (navigator.language.startsWith('ru') ? 'ru' : 'en');
    document.documentElement.setAttribute('lang', savedLang);
    changeLanguage(savedLang);


    initTypewriter();


    setupEventListeners();
});


function setupEventListeners() {
    document.getElementById('theme-toggle').addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        

        const themeButton = document.getElementById('theme-toggle');
        themeButton.textContent = newTheme === 'dark' ? '🌓' : '🌒';
    });

    document.getElementById('lang-toggle').addEventListener('click', () => {
        const currentLang = document.documentElement.getAttribute('lang');
        const newLang = currentLang === 'en' ? 'ru' : 'en';
        document.documentElement.setAttribute('lang', newLang);
        changeLanguage(newLang);
        localStorage.setItem('language', newLang);
        

        const langButton = document.getElementById('lang-toggle');
        langButton.textContent = newLang === 'en' ? 'RU/EN' : 'EN/RU';
    });


    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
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
}


function initTypewriter() {
    const texts = {
        en: "$ npm run hack\n// Explore web security vulnerabilities",
        ru: "$ npm run hack\n// Исследуйте уязвимости веб-безопасности"
    };
    
    const currentLang = document.documentElement.getAttribute('lang');
    const text = texts[currentLang] || texts.en;
    const element = document.getElementById('typewriter');
    let i = 0;
    
    function typeWriter() {
        if (i < text.length) {

            if (text.charAt(i) === '\n') {
                element.innerHTML += '<br>';
            } else {
                element.innerHTML += text.charAt(i);
            }
            i++;
            setTimeout(typeWriter, Math.random() * 50 + 30);
        } else {

            element.innerHTML += '<span class="blink">_</span>';
        }
    }
    

    element.innerHTML = '';
    typeWriter();
}