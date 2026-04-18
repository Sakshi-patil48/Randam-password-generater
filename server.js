const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// API endpoint to generate a password
app.get('/generate-password', (req, res) => {
    const { length, uppercaseCount, numbersCount, symbolsCount } = req.query;
    
    try {
        const password = generatePassword({
            length: parseInt(length, 10),
            uppercaseCount: parseInt(uppercaseCount, 10),
            numbersCount: parseInt(numbersCount, 10),
            symbolsCount: parseInt(symbolsCount, 10),
        });
        res.json({ password });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

function generatePassword(options) {
    const { length, uppercaseCount, numbersCount, symbolsCount } = options;

    const charsets = {
        lowercase: 'abcdefghijklmnopqrstuvwxyz',
        uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
        numbers: '0123456789',
        symbols: '!@#$%^&*()_+~`|}{[]:;?><,./-=',
    };

    const lowercaseCount = length - uppercaseCount - numbersCount - symbolsCount;

    if (lowercaseCount < 0) {
        throw new Error('Sum of character counts cannot exceed total password length.');
    }

    let result = [];

    // Helper to get random chars from a set
    const getRandomChars = (charset, count) => {
        for (let i = 0; i < count; i++) {
            const randomIndex = Math.floor(Math.random() * charset.length);
            result.push(charset[randomIndex]);
        }
    };

    getRandomChars(charsets.uppercase, uppercaseCount);
    getRandomChars(charsets.numbers, numbersCount);
    getRandomChars(charsets.symbols, symbolsCount);
    getRandomChars(charsets.lowercase, lowercaseCount);

    // Shuffle the final array to ensure randomness
    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }

    return result.join('');
}

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});
