const display = document.getElementById('display');
const themeSwitch = document.getElementById('themeSwitch');
let memory = 0;

/* ========== BASIC FUNCTIONS ========== */
function appendValue(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = '';
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
}

function calculateResult() {
  try {
    if (display.value === '') return;
    let result = eval(display.value.replace('%', '/100'));
    display.value = result;
  } catch {
    display.value = 'Error';
  }
}

function calculateSqrt() {
  try {
    if (display.value === '') return;
    let result = Math.sqrt(parseFloat(display.value));
    if (isNaN(result)) display.value = 'Error';
    else display.value = result;
  } catch {
    display.value = 'Error';
  }
}

/* ========== MEMORY FUNCTIONS ========== */
function memoryAdd() {
  if (display.value !== '') memory += parseFloat(display.value);
}

function memorySubtract() {
  if (display.value !== '') memory -= parseFloat(display.value);
}

function memoryRecall() {
  display.value = memory.toString();
}

function memoryClear() {
  memory = 0;
}

/* ========== KEYBOARD SUPPORT ========== */
document.addEventListener('keydown', (e) => {
  const allowedKeys = '0123456789+-*/.%';
  
  if (allowedKeys.includes(e.key)) appendValue(e.key);
  else if (e.key === 'Enter') calculateResult();
  else if (e.key === 'Backspace') deleteLast();
  else if (e.key === 'Escape') clearDisplay();
});

/* ===== Theme Toggle ===== */
themeSwitch.addEventListener('change', () => {
  document.body.classList.toggle('light');
  const isLight = document.body.classList.contains('light');
  themeLabel.textContent = isLight ? '☀️ Light Mode' : '🌙 Dark Mode';
  localStorage.setItem('theme', isLight ? 'light' : 'dark');
});

// Load saved theme
window.addEventListener('DOMContentLoaded', () => {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'light') {
    document.body.classList.add('light');
    themeSwitch.checked = true;
    themeLabel.textContent = '☀️ Light Mode';
  }
});

// Load saved theme
window.onload = () => {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'light') {
    document.body.classList.add('light');
    themeSwitch.checked = true;
  }
};
