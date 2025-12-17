const celsiusInput = document.getElementById('celsius');
const fahrenheitInput = document.getElementById('fahrenheit');
const resetBtn = document.getElementById('reset-btn');

function roundNumber(num) {
    return Math.round(num * 100) / 100;
}

function celsiusToFahrenheit(c) {
    return (c * 9 / 5) + 32;
}

function fahrenheitToCelsius(f) {
    return (f - 32) * 5 / 9;
}

celsiusInput.addEventListener('input', (e) => {
    const cVal = parseFloat(e.target.value);
    if (!isNaN(cVal)) {
        const fVal = celsiusToFahrenheit(cVal);
        fahrenheitInput.value = roundNumber(fVal);
    } else {
        fahrenheitInput.value = '';
    }
});

fahrenheitInput.addEventListener('input', (e) => {
    const fVal = parseFloat(e.target.value);
    if (!isNaN(fVal)) {
        const cVal = fahrenheitToCelsius(fVal);
        celsiusInput.value = roundNumber(cVal);
    } else {
        celsiusInput.value = '';
    }
});

resetBtn.addEventListener('click', () => {
    celsiusInput.value = '';
    fahrenheitInput.value = '';
    celsiusInput.focus();
});
