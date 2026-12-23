function performOperations() {
    const raw1 = document.getElementById('val1').value;
    const raw2 = document.getElementById('val2').value;

    // 1. Тест із рядковим/символьним значенням (наприклад, "abc" або "12")
    const charValue = 'abc';

    // 2. Спробуємо числове перетворення для демонстрації різниці в Scope
    const num1 = Number(raw1);
    const num2 = Number(raw2);

    // Виклик спільної функції з різним порядком операцій
    const sumFirstReport = calculateAll(num1, num2, charValue, 'addFirst');
    const mulFirstReport = calculateAll(num1, num2, charValue, 'mulFirst');
    const divFirstReport = calculateAll(num1, num2, charValue, 'divFirst');

    document.getElementById('result').textContent =
        `${sumFirstReport} | ${mulFirstReport} | ${divFirstReport}`;
}

function calculateAll(a, b, textVal, mode) {
    // Зупинка для перевірки a, b, textVal та порядку виконання у Scope
    debugger;

    let addition;
    let multiplication;
    let division;

    if (mode === 'addFirst') {
        addition = a + b;
        multiplication = a * b;
        division = b !== 0 ? a / b : 'Division by zero';
    } else if (mode === 'mulFirst') {
        multiplication = a * b;
        addition = a + b;
        division = b !== 0 ? a / b : 'Division by zero';
    } else {
        division = b !== 0 ? a / b : 'Division by zero';
        addition = a + b;
        multiplication = a * b;
    }

    // Демонстрація конкатенації з рядком (символьним значенням)
    const mixedWithText = a + textVal;

    return `[${mode}] +:${addition}, *:${multiplication}, /:${division}, mixed:${mixedWithText}`;
}