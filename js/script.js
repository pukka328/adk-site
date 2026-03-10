document.addEventListener("DOMContentLoaded", () => {
    const toggleButton = document.getElementById('calc-toggle');
    const popup = document.getElementById('calc-popup');

    toggleButton.addEventListener('click', () => {
        popup.style.display = popup.style.display === 'flex' ? 'none' : 'flex';
    });

    const calcButton = document.getElementById('calc-button');
    const weightInput = document.getElementById('cargo-weight');
    const distanceInput = document.getElementById('distance');
    const typeSelect = document.getElementById('cargo-type');
    const resultSpan = document.getElementById('calc-result');

    calcButton.addEventListener('click', () => {
        const weight = parseFloat(weightInput.value);
        const distance = parseFloat(distanceInput.value);
        const type = typeSelect.value;

        if (isNaN(weight) || isNaN(distance) || weight <= 0 || distance <= 0) {
            resultSpan.textContent = 'Введите корректные значения!';
            return;
        }

        const basePrice = 10;
        const typeCoeff = type === 'express' ? 1.5 : 1;
        const cost = basePrice * distance * typeCoeff * (weight / 100);

        resultSpan.textContent = `≈ ${cost.toFixed(2)} ₽`;
    });
});