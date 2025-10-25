// Налоговые ставки для Узбекистана (2024)
const TAX_RATES = {
    profitTax: 0.15,      // Налог на прибыль - 15%
    vat: 0.12,            // НДС - 12%
    socialTax: 0.25,      // Социальный налог - 25%
    incomeTax: 0.12       // НДФЛ - 12%
};

function formatNumber(number) {
    return new Intl.NumberFormat('ru-RU').format(Math.round(number));
}

function calculateTaxes() {
    // Получение данных из формы
    const revenue = parseFloat(document.getElementById('revenue').value) || 0;
    const expenses = parseFloat(document.getElementById('expenses').value) || 0;
    const salaryFund = parseFloat(document.getElementById('salaryFund').value) || 0;
    const vatType = document.getElementById('vatType').value;

    // Валидация
    if (revenue === 0) {
        alert('Пожалуйста, введите выручку');
        return;
    }

    if (expenses > revenue) {
        alert('Расходы не могут превышать выручку');
        return;
    }

    // Расчет прибыли
    const profit = revenue - expenses;

    // Расчет налога на прибыль
    const profitTax = profit > 0 ? profit * TAX_RATES.profitTax : 0;

    // Расчет НДС
    const vat = vatType === 'withVAT' ? revenue * TAX_RATES.vat : 0;

    // Расчет социального налога
    const socialTax = salaryFund * TAX_RATES.socialTax;

    // Расчет НДФЛ
    const incomeTax = salaryFund * TAX_RATES.incomeTax;

    // Общая сумма налогов
    const totalTax = profitTax + vat + socialTax + incomeTax;

    // Чистая прибыль после налогов
    const netProfit = profit - profitTax;

    // Налоговая нагрузка (от выручки)
    const taxBurden = revenue > 0 ? (totalTax / revenue) * 100 : 0;

    // Отображение результатов
    document.getElementById('profit').textContent = formatNumber(profit) + ' сум';
    document.getElementById('profitTax').textContent = formatNumber(profitTax) + ' сум';
    document.getElementById('vat').textContent = formatNumber(vat) + ' сум';
    document.getElementById('socialTax').textContent = formatNumber(socialTax) + ' сум';
    document.getElementById('incomeTax').textContent = formatNumber(incomeTax) + ' сум';
    document.getElementById('totalTax').textContent = formatNumber(totalTax) + ' сум';
    document.getElementById('netProfit').textContent = formatNumber(netProfit) + ' сум';
    document.getElementById('taxBurden').textContent = taxBurden.toFixed(2) + '%';

    // Показать/скрыть строку НДС в зависимости от типа
    const vatRow = document.getElementById('vatRow');
    if (vatType === 'withVAT') {
        vatRow.style.display = 'flex';
    } else {
        vatRow.style.display = 'none';
    }

    // Показать блок результатов
    document.getElementById('results').style.display = 'block';

    // Плавная прокрутка к результатам
    document.getElementById('results').scrollIntoView({
        behavior: 'smooth',
        block: 'nearest'
    });
}

// Добавление форматирования чисел при вводе
function setupNumberFormatting() {
    const numberInputs = document.querySelectorAll('input[type="number"]');

    numberInputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.value) {
                const value = parseFloat(this.value.replace(/\s/g, ''));
                if (!isNaN(value)) {
                    this.value = value;
                }
            }
        });
    });
}

// Обработка Enter для расчета
function setupEnterKey() {
    const inputs = document.querySelectorAll('input, select');

    inputs.forEach(input => {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                calculateTaxes();
            }
        });
    });
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    setupNumberFormatting();
    setupEnterKey();
});
