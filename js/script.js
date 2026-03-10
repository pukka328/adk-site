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

// Плавный скролл для всех ссылок в навигации
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

const scrollTopBtn = document.getElementById('scroll-top');

// Показывать кнопку, если прокрутка > 300px
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollTopBtn.style.display = 'block';
    } else {
        scrollTopBtn.style.display = 'none';
    }
});

// При клике — плавно наверх
scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});