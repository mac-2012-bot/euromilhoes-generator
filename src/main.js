// Euromilhões Number Generator
function generateEuroMillionsNumbers() {
    // Generate 5 main numbers (1-50)
    const mainNumbers = new Set();
    while (mainNumbers.size < 5) {
        const num = Math.floor(Math.random() * 50) + 1;
        mainNumbers.add(num);
    }

    // Generate 2 lucky stars (1-12)
    const luckyStars = new Set();
    while (luckyStars.size < 2) {
        const star = Math.floor(Math.random() * 12) + 1;
        luckyStars.add(star);
    }

    // Sort the numbers
    const sortedMainNumbers = Array.from(mainNumbers).sort((a, b) => a - b);
    const sortedLuckyStars = Array.from(luckyStars).sort((a, b) => a - b);

    return {
        mainNumbers: sortedMainNumbers,
        luckyStars: sortedLuckyStars
    };
}

// Update the UI with the generated numbers
function updateUI() {
    const result = generateEuroMillionsNumbers();
    const appDiv = document.getElementById('app');
    
    appDiv.innerHTML = `
        <div class="euromilhoes-generator">
            <h1>Gerador de Números do Euromilhões</h1>
            <div class="numbers-container">
                <div class="main-numbers">
                    <h2>Números Principais</h2>
                    <div class="numbers">
                        ${result.mainNumbers.map(num => `<span class="number">${num}</span>`).join('')}
                    </div>
                </div>
                <div class="lucky-stars">
                    <h2>Estrelas da Sorte</h2>
                    <div class="stars">
                        ${result.luckyStars.map(star => `<span class="star">${star}</span>`).join('')}
                    </div>
                </div>
            </div>
            <button id="generate-btn">Gerar Novos Números</button>
        </div>
    `;

    // Add event listener to the button
    document.getElementById('generate-btn').addEventListener('click', updateUI);
}

// Initialize the app
updateUI();