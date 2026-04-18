document.addEventListener('DOMContentLoaded', () => {
    // --- THEME SWITCHER ---
    const themeSelect = document.getElementById('theme-select');
    const body = document.body;

    const applyTheme = (theme) => {
        body.classList.remove('light-mode', 'pink-mode');
        if (theme === 'light') {
            body.classList.add('light-mode');
        } else if (theme === 'pink') {
            body.classList.add('pink-mode');
        }
        themeSelect.value = theme;
    };

    themeSelect.addEventListener('change', (e) => {
        const selectedTheme = e.target.value;
        localStorage.setItem('theme', selectedTheme);
        applyTheme(selectedTheme);
    });

    (() => {
        const savedTheme = localStorage.getItem('theme') || 'dark';
        applyTheme(savedTheme);
    })();

    // --- DOM ELEMENTS ---
    const passwordEl = document.getElementById('password');
    const generateBtn = document.getElementById('generate-btn');
    const copyBtn = document.getElementById('copy-btn');
    const validationMessage = document.getElementById('validation-message');
    
    // Sliders and their value displays
    const sliders = {
        length: { input: document.getElementById('length'), display: document.getElementById('length-value') },
        uppercase: { input: document.getElementById('uppercase-count'), display: document.getElementById('uppercase-count-value') },
        numbers: { input: document.getElementById('numbers-count'), display: document.getElementById('numbers-count-value') },
        symbols: { input: document.getElementById('symbols-count'), display: document.getElementById('symbols-count-value') },
    };

    // --- STATE MANAGEMENT & VALIDATION ---
    const updateUI = () => {
        // Update display values
        for (const key in sliders) {
            sliders[key].display.textContent = sliders[key].input.value;
        }

        const len = parseInt(sliders.length.input.value, 10);
        const upper = parseInt(sliders.uppercase.input.value, 10);
        const nums = parseInt(sliders.numbers.input.value, 10);
        const syms = parseInt(sliders.symbols.input.value, 10);

        const totalChars = upper + nums + syms;

        if (totalChars > len) {
            validationMessage.textContent = 'Character counts cannot exceed total length.';
            generateBtn.disabled = true;
            generateBtn.style.opacity = '0.5';
            generateBtn.style.cursor = 'not-allowed';
        } else {
            validationMessage.textContent = '';
            generateBtn.disabled = false;
            generateBtn.style.opacity = '1';
            generateBtn.style.cursor = 'pointer';
        }
    };

    // Add event listeners to all sliders
    for (const key in sliders) {
        sliders[key].input.addEventListener('input', updateUI);
    }
    
    // --- PASSWORD HISTORY ---
    const historyList = document.getElementById('history-list');
    const clearHistoryBtn = document.getElementById('clear-history-btn');
    let passwordHistory = JSON.parse(localStorage.getItem('passwordHistory')) || [];

    const renderHistory = () => {
        historyList.innerHTML = '';
        const recentHistory = passwordHistory.slice(-10).reverse();
        if (recentHistory.length === 0) {
            historyList.innerHTML = '<li class="history-item-none">No passwords generated yet.</li>';
        } else {
            recentHistory.forEach(pass => {
                const li = document.createElement('li');
                li.className = 'history-item';
                li.innerHTML = `<span>${pass}</span><button class="copy-history-btn">Copy</button>`;
                historyList.appendChild(li);
            });
        }
    };
    
    const addToHistory = (password) => {
        passwordHistory.push(password);
        localStorage.setItem('passwordHistory', JSON.stringify(passwordHistory));
        renderHistory();
    };

    clearHistoryBtn.addEventListener('click', () => {
        passwordHistory = [];
        localStorage.removeItem('passwordHistory');
        renderHistory();
    });

    historyList.addEventListener('click', (e) => {
        if (e.target.classList.contains('copy-history-btn')) {
            navigator.clipboard.writeText(e.target.previousElementSibling.textContent).then(() => {
                e.target.textContent = 'Copied!';
                setTimeout(() => { e.target.textContent = 'Copy'; }, 2000);
            });
        }
    });

    // --- MAIN ACTIONS ---
    generateBtn.addEventListener('click', async () => {
        const length = sliders.length.input.value;
        const uppercaseCount = sliders.uppercase.input.value;
        const numbersCount = sliders.numbers.input.value;
        const symbolsCount = sliders.symbols.input.value;

        const response = await fetch(`/generate-password?length=${length}&uppercaseCount=${uppercaseCount}&numbersCount=${numbersCount}&symbolsCount=${symbolsCount}`);
        const data = await response.json();
        passwordEl.value = data.password;
        addToHistory(data.password);
    });

    copyBtn.addEventListener('click', () => {
        if (!passwordEl.value) return;
        navigator.clipboard.writeText(passwordEl.value).then(() => {
            copyBtn.textContent = 'Copied!';
            copyBtn.style.backgroundColor = '#28a745';
            setTimeout(() => {
                copyBtn.textContent = 'Copy';
                copyBtn.style.backgroundColor = '';
            }, 2000);
        });
    });

    // Initial UI setup
    updateUI();
    renderHistory();
});
