function executeXSS() {
    const userInput = document.getElementById('xss-input').value;
    const outputDiv = document.getElementById('xss-output');
    

    outputDiv.innerHTML = '';
    

    outputDiv.innerHTML = userInput;
    

    if (/(<script>|javascript:|on\w+=)/i.test(userInput)) {
        const warning = document.createElement('div');
        warning.className = 'warning';
        warning.textContent = '⚠️ ' + (document.documentElement.lang === 'ru' ? 
            'Этот ввод может быть опасным!' : 'This input could be dangerous!');
        outputDiv.appendChild(warning);
    }
}

function showFix() {
    const fixDiv = document.getElementById('xss-fix');
    const outputDiv = document.getElementById('xss-output');
    

    fixDiv.classList.toggle('hidden');
    

    outputDiv.innerHTML = '';
    

    const button = document.querySelector('[onclick="showFix()"]');
    if (fixDiv.classList.contains('hidden')) {
        button.textContent = document.documentElement.lang === 'ru' ? 
            'Показать защиту' : 'Show Fix';
    } else {
        button.textContent = document.documentElement.lang === 'ru' ? 
            'Скрыть защиту' : 'Hide Fix';
    }
}