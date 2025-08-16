const translations = {
    en: {
        "title": "HackShield Playground",
        "startDemo": "Start Demo",
        "xssDemo": "XSS Playground",
        "xssDesc": "Try cross-site scripting attacks",
        "passwordDemo": "Password Cracker",
        "passwordDesc": "See how fast passwords can be cracked",
        "headersDemo": "Headers Checker",
        "headersDesc": "Analyze website security headers",
        "cryptoDemo": "Crypto Lab",
        "cryptoDesc": "Experiment with encryption",
        "xssTitle": "XSS Attack Demo",
        "xssPlaceholder": "<script>alert('XSS')</script>",
        "execute": "Execute",
        "showFix": "Show Fix",
        "output": "Output:",
        "fixTitle": "Protection:",
        "passwordTitle": "Password Strength Tester",
        "passwordPlaceholder": "Try 'password123'",
        "testPassword": "Test Password",
        "result": "Result:",
        "headersTitle": "Security Headers Checker",
        "urlPlaceholder": "https://example.com",
        "checkHeaders": "Check Headers",
        "headersFound": "Headers Found:",
        "cryptoTitle": "Crypto Playground",
        "cryptoPlaceholder": "Secret message",
        "encrypt": "Encrypt",
        "decrypt": "Decrypt",
        "educational": "For educational purposes only"
    },
    ru: {
        "title": "Полигон безопасности",
        "startDemo": "Начать демонстрацию",
        "xssDemo": "XSS Полигон",
        "xssDesc": "Попробуйте межсайтовый скриптинг",
        "passwordDemo": "Взлом паролей",
        "passwordDesc": "Узнайте, как быстро взламывают пароли",
        "headersDemo": "Проверка заголовков",
        "headersDesc": "Анализ безопасности сайтов",
        "cryptoDemo": "Криптография",
        "cryptoDesc": "Эксперименты с шифрованием",
        "xssTitle": "Демонстрация XSS-атаки",
        "xssPlaceholder": "<script>alert('XSS')</script>",
        "execute": "Выполнить",
        "showFix": "Показать защиту",
        "output": "Результат:",
        "fixTitle": "Защита:",
        "passwordTitle": "Проверка пароля",
        "passwordPlaceholder": "Попробуйте 'password123'",
        "testPassword": "Проверить пароль",
        "result": "Результат:",
        "headersTitle": "Проверка заголовков",
        "urlPlaceholder": "https://example.com",
        "checkHeaders": "Проверить",
        "headersFound": "Найдены заголовки:",
        "cryptoTitle": "Криптография",
        "cryptoPlaceholder": "Секретное сообщение",
        "encrypt": "Зашифровать",
        "decrypt": "Расшифровать",
        "educational": "Только для учебных целей"
    }
};

function changeLanguage(lang) {

    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });
    

    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
        const key = el.getAttribute("data-i18n-placeholder");
        if (translations[lang][key]) {
            el.placeholder = translations[lang][key];
        }
    });
    

    initTypewriter();
}