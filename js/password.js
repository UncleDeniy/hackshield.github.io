function testPassword() {
    const password = document.getElementById('password-input').value;
    const resultDiv = document.getElementById('password-result');
    const strengthBar = document.getElementById('password-strength');
    const crackTime = document.getElementById('crack-time');
    const feedbackList = document.getElementById('password-feedback');
    

    const strength = calculatePasswordStrength(password);
    const crackDuration = estimateCrackTime(strength);
    

    strengthBar.style.width = strength.score * 25 + '%';
    

    if (strength.score < 2) {
        strengthBar.style.backgroundColor = 'var(--danger-color)';
    } else if (strength.score < 4) {
        strengthBar.style.backgroundColor = 'var(--warning-color)';
    } else {
        strengthBar.style.backgroundColor = 'var(--success-color)';
    }
    

    crackTime.textContent = getCrackTimeMessage(crackDuration);
    feedbackList.innerHTML = '';
    
    strength.feedback.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        feedbackList.appendChild(li);
    });
    
    resultDiv.classList.remove('hidden');
}

function calculatePasswordStrength(password) {
    let score = 0;
    const feedback = [];
    const lang = document.documentElement.lang;
    

    if (password.length >= 12) score += 2;
    else if (password.length >= 8) score += 1;
    else feedback.push(lang === 'ru' ? 'Слишком короткий (минимум 8 символов)' : 'Too short (min 8 chars)');
    

    const hasLower = /[a-z]/.test(password);
    const hasUpper = /[A-Z]/.test(password);
    const hasNumber = /\d/.test(password);
    const hasSpecial = /[^a-zA-Z0-9]/.test(password);
    
    if (hasLower && hasUpper) score += 1;
    if (hasNumber) score += 1;
    if (hasSpecial) score += 1;
    
    if (!hasLower || !hasUpper) {
        feedback.push(lang === 'ru' ? 'Используйте заглавные и строчные буквы' : 'Use both upper and lower case');
    }
    if (!hasNumber) {
        feedback.push(lang === 'ru' ? 'Добавьте цифры' : 'Add numbers');
    }
    if (!hasSpecial) {
        feedback.push(lang === 'ru' ? 'Добавьте спецсимволы' : 'Add special characters');
    }
    

    const commonPasswords = ['password', '123456', 'qwerty', 'admin', 'welcome'];
    if (commonPasswords.includes(password.toLowerCase())) {
        score = 0;
        feedback.push(lang === 'ru' ? 'Очень распространённый пароль' : 'Very common password');
    }
    
    return {
        score: Math.min(4, score),
        feedback: feedback.length ? feedback : 
            [lang === 'ru' ? 'Отличный пароль!' : 'Excellent password!']
    };
}

function estimateCrackTime(strength) {

    const baseTime = 0.001; 
    

    return baseTime * Math.pow(10, strength.score * 2);
}

function getCrackTimeMessage(seconds) {
    const lang = document.documentElement.lang;
    
    if (seconds < 1) {
        return lang === 'ru' ? 
            'Взломан мгновенно! 😱' : 
            'Cracked instantly! 😱';
    } else if (seconds < 60) {
        return lang === 'ru' ? 
            `Взломан за ${Math.round(seconds)} секунд` : 
            `Cracked in ${Math.round(seconds)} seconds`;
    } else if (seconds < 3600) {
        const minutes = Math.round(seconds / 60);
        return lang === 'ru' ? 
            `Взломан за ~${minutes} минут` : 
            `Cracked in ~${minutes} minutes`;
    } else if (seconds < 86400) {
        const hours = Math.round(seconds / 3600);
        return lang === 'ru' ? 
            `Взломан за ~${hours} часов` : 
            `Cracked in ~${hours} hours`;
    } else if (seconds < 31536000) {
        const days = Math.round(seconds / 86400);
        return lang === 'ru' ? 
            `Взломан за ~${days} дней` : 
            `Cracked in ~${days} days`;
    } else {
        const years = Math.round(seconds / 31536000);
        return lang === 'ru' ? 
            `Взлом займёт ~${years} лет` : 
            `Cracking would take ~${years} years`;
    }
}