
const securityHeaders = {
    'strict-transport-security': {
        name: 'Strict-Transport-Security',
        description: {
            en: 'Ensures all communication is over HTTPS',
            ru: 'Обеспечивает HTTPS-соединение'
        },
        importance: 'high'
    },
    'content-security-policy': {
        name: 'Content-Security-Policy',
        description: {
            en: 'Prevents XSS attacks by restricting resources',
            ru: 'Защита от XSS через ограничение ресурсов'
        },
        importance: 'high'
    },
    'x-frame-options': {
        name: 'X-Frame-Options',
        description: {
            en: 'Prevents clickjacking attacks',
            ru: 'Защита от атак clickjacking'
        },
        importance: 'medium'
    },
    'x-content-type-options': {
        name: 'X-Content-Type-Options',
        description: {
            en: 'Prevents MIME type sniffing',
            ru: 'Запрещает MIME-sniffing'
        },
        importance: 'medium'
    },
    'referrer-policy': {
        name: 'Referrer-Policy',
        description: {
            en: 'Controls referrer information',
            ru: 'Контроль информации о реферере'
        },
        importance: 'low'
    },
    'permissions-policy': {
        name: 'Permissions-Policy',
        description: {
            en: 'Controls browser features access',
            ru: 'Контроль доступа к функциям браузера'
        },
        importance: 'medium'
    }
};

async function checkHeaders() {
    const urlInput = document.getElementById('url-input').value;
    const resultDiv = document.getElementById('headers-result');
    const headersList = document.getElementById('headers-list');
    const ratingDiv = document.getElementById('security-rating');
    
    if (!urlInput) {
        alert(document.documentElement.lang === 'ru' ? 
            'Пожалуйста, введите URL' : 'Please enter a URL');
        return;
    }
    
    try {
        const mockHeaders = getMockHeaders(urlInput);
        
        headersList.innerHTML = '';
        let score = 0;
        let maxScore = 0;
        

        Object.keys(securityHeaders).forEach(key => {
            const headerInfo = securityHeaders[key];
            maxScore += headerInfo.importance === 'high' ? 3 : 
                        headerInfo.importance === 'medium' ? 2 : 1;
            
            const headerItem = document.createElement('div');
            headerItem.className = 'header-item';
            
            const headerName = document.createElement('div');
            headerName.className = 'header-name';
            headerName.textContent = headerInfo.name;
            
            const headerStatus = document.createElement('div');
            headerStatus.className = 'header-status';
            
            if (mockHeaders[key]) {
                score += headerInfo.importance === 'high' ? 3 : 
                        headerInfo.importance === 'medium' ? 2 : 1;
                
                headerStatus.innerHTML = `<span class="success">✓</span> ${mockHeaders[key]}`;
                headerStatus.title = headerInfo.description[document.documentElement.lang] || 
                                    headerInfo.description.en;
            } else {
                headerStatus.innerHTML = `<span class="danger">✗</span> ${
                    document.documentElement.lang === 'ru' ? 'Отсутствует' : 'Missing'
                }`;
            }
            
            headerItem.appendChild(headerName);
            headerItem.appendChild(headerStatus);
            headersList.appendChild(headerItem);
        });
        

        const rating = Math.round((score / maxScore) * 100);
        let ratingText, ratingClass;
        
        if (rating >= 80) {
            ratingText = document.documentElement.lang === 'ru' ? 
                'Отличная безопасность!' : 'Excellent security!';
            ratingClass = 'success';
        } else if (rating >= 50) {
            ratingText = document.documentElement.lang === 'ru' ? 
                'Средняя безопасность' : 'Average security';
            ratingClass = 'warning';
        } else {
            ratingText = document.documentElement.lang === 'ru' ? 
                'Слабая безопасность!' : 'Poor security!';
            ratingClass = 'danger';
        }
        
        ratingDiv.innerHTML = `
            <h4>${document.documentElement.lang === 'ru' ? 'Рейтинг безопасности:' : 'Security Rating:'}</h4>
            <div class="rating ${ratingClass}">${rating}% - ${ratingText}</div>
            <p>${document.documentElement.lang === 'ru' ? 
                'Найдено заголовков:' : 'Headers found:'} ${Object.keys(mockHeaders).length}/${Object.keys(securityHeaders).length}</p>
        `;
        
        resultDiv.classList.remove('hidden');
    } catch (error) {
        alert(document.documentElement.lang === 'ru' ? 
            'Ошибка при проверке заголовков' : 'Error checking headers');
        console.error(error);
    }
}

function getMockHeaders(url) {

    const mockData = {
        'example.com': {
            'strict-transport-security': 'max-age=63072000; includeSubDomains; preload',
            'content-security-policy': "default-src 'self'",
            'x-frame-options': 'DENY',
            'x-content-type-options': 'nosniff'
        },
        'github.com': {
            'strict-transport-security': 'max-age=31536000; includeSubDomains; preload',
            'content-security-policy': "default-src 'none'",
            'x-frame-options': 'DENY',
            'x-content-type-options': 'nosniff',
            'referrer-policy': 'origin-when-cross-origin',
            'permissions-policy': 'interest-cohort=()'
        },
        'weak.example': {
            'x-frame-options': 'SAMEORIGIN'
        }
    };
    
    const domain = url.replace(/^https?:\/\/([^/]+).*$/, '$1');
    return mockData[domain] || mockData['weak.example'];
}