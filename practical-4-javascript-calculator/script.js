// Calculate only when both inputs contain finite numbers.
const form = document.getElementById('calculator-form');
const result = document.getElementById('result');
const operations = {
  add: (a, b) => a + b,
  subtract: (a, b) => a - b,
  multiply: (a, b) => a * b,
  divide: (a, b) => a / b
};
document.querySelectorAll('[data-operation]').forEach((button) => {
  button.addEventListener('click', () => {
    const first = document.getElementById('first');
    const second = document.getElementById('second');
    const a = first.valueAsNumber;
    const b = second.valueAsNumber;
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
      result.textContent = 'Enter two valid numbers.';
      return;
    }
    const operation = button.dataset.operation;
    if (operation === 'divide' && b === 0) {
      result.textContent = 'Cannot divide by zero.';
      return;
    }
    const answer = operations[operation](a, b);
    result.textContent = Number.isFinite(answer) ? 'Result: ' + answer : 'Result is outside the supported range.';
  });
});
form.addEventListener('submit', (event) => event.preventDefault());
form.addEventListener('reset', () => { result.textContent = 'Result will appear here.'; });
