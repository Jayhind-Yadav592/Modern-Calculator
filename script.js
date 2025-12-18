

let display = document.querySelector('.display');
let buttons = document.querySelectorAll('.button');
let memoryStatus = document.getElementById('memoryStatus');
let memoryIndicator = document.querySelector('.memory-indicator');

let currentValue = '0';
let previousValue = '';
let operation = null;
let shouldResetDisplay = false;
let memoryValue = 0;

// Update memory display
function updateMemoryDisplay() {
    memoryStatus.textContent = `Memory: ${memoryValue}`;
    if (memoryValue !== 0) {
        memoryIndicator.classList.add('active');
    } else {
        memoryIndicator.classList.remove('active');
    }
}

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.textContent;

        // Memory functions
        if (value === 'MC') {
            memoryValue = 0;
            updateMemoryDisplay();
            return;
        }

        if (value === 'MR') {
            currentValue = String(memoryValue);
            updateDisplay();
            shouldResetDisplay = true;
            return;
        }

        if (value === 'M+') {
            memoryValue += parseFloat(currentValue);
            updateMemoryDisplay();
            shouldResetDisplay = true;
            return;
        }

        if (value === 'M-') {
            memoryValue -= parseFloat(currentValue);
            updateMemoryDisplay();
            shouldResetDisplay = true;
            return;
        }

        // Clear function
        if (value === 'C') {
            currentValue = '0';
            previousValue = '';
            operation = null;
            shouldResetDisplay = false;
            updateDisplay();
            return;
        }

        // Backspace function
        if (value === '⌫') {
            currentValue = currentValue.length > 1 ? currentValue.slice(0, -1) : '0';
            updateDisplay();
            return;
        }

        // Equals function
        if (value === '=') {
            if (operation && previousValue !== '') {
                currentValue = calculate(previousValue, currentValue, operation);
                operation = null;
                previousValue = '';
                shouldResetDisplay = true;
                updateDisplay();
            }
            return;
        }

        // Operator functions
        if (['+', '-', '×', '÷', '%'].includes(value)) {
            if (operation && previousValue !== '' && !shouldResetDisplay) {
                currentValue = calculate(previousValue, currentValue, operation);
            }
            operation = value;
            previousValue = currentValue;
            shouldResetDisplay = true;
            updateDisplay();
            return;
        }

        // Decimal point
        if (value === '.' && currentValue.includes('.')) {
            return;
        }

        // Number input
        if (shouldResetDisplay || currentValue === '0') {
            currentValue = value === '.' ? '0.' : value;
            shouldResetDisplay = false;
        } else {
            currentValue += value;
        }

        updateDisplay();
    });
});

function calculate(a, b, op) {
    const num1 = parseFloat(a);
    const num2 = parseFloat(b);

    switch (op) {
        case '+': return String(num1 + num2);
        case '-': return String(num1 - num2);
        case '×': return String(num1 * num2);
        case '÷': return num2 !== 0 ? String(num1 / num2) : 'Error';
        case '%': return String(num1 % num2);
        default: return b;
    }
}

function updateDisplay() {
    display.value = currentValue;
}

// Initialize memory display
updateMemoryDisplay();
