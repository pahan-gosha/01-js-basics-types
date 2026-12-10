// 1.1 length: кількість символів
function getStringLength(str) {
  return str.length;
}

// 1.2 великі літери
function toUpperCase(str) {
  return str.toUpperCase();
}

// 1.3 trim прибирає пробіли по краях
function trimString(str) {
  return str.trim();
}

// 1.4 slice(-1) бере останній символ, а для "" повертає ""
function getLastChar(str) {
  return str.slice(-1);
}


// 1.5 + склеює рядки, " " це пробіл
function combineStrings(str1, str2) {
  return str1 + " " + str2;
}

// 1.6 replace замінює перший збіг
function replaceWord(str, target, replacement) {
  return str.replace(target, replacement);
}

// 1.7 slice вирізає від start до end (end не входить)
function getSubstring(str, start, end) {
  return str.slice(start, end);
}

// 1.8 повторити count разів
function repeatString(str, count) {
  return str.repeat(count);
}

// 1.9 дописати * на початку до потрібної довжини
function padStartWithAsterisk(str, targetLength) {
  return str.padStart(targetLength, "*");
}

// 1.10 тип значення
function getType(value) {
  return typeof value;
}

// 1.11 ціле число з рядка, 10 означає десяткову систему
function parseInteger(str) {
  return parseInt(str, 10);
}

// 1.12 чи це NaN ("не число")
function checkIsNaN(value) {
  return Number.isNaN(value);
}

// 1.13 toFixed округлює, але дає рядок, тому Number
function roundToDecimal(num, decimals) {
  return Number(num.toFixed(decimals));
}

// 1.14 округлення вниз
function roundDown(num) {
  return Math.floor(num);
}

// 1.15 найбільше число
function findMax(a, b, c) {
  return Math.max(a, b, c);
}

// 1.16 остача від ділення
function getRemainder(a, b) {
  return a % b;
}

// 1.17 степінь
function exponentiate(base, exponent) {
  return base ** exponent;
}

// 1.18 + перед значенням робить з нього число
function sumWithUnaryPlus(a, b) {
  return +a + +b;
}

// 1.19 += додати, *= помножити
function applyCompoundOperators(num, addVal, multVal) {
  let result = num;
  result += addVal;
  result *= multVal;
  return result;
}

// 1.20 тільки вивести в консоль, без return
function logGreeting(name) {
  console.log(`Hello, ${name}!`);
}

module.exports = {
  getStringLength,
  toUpperCase,
  trimString,
  getLastChar,
  combineStrings,
  replaceWord,
  getSubstring,
  repeatString,
  padStartWithAsterisk,
  getType,
  parseInteger,
  checkIsNaN,
  roundToDecimal,
  roundDown,
  findMax,
  getRemainder,
  exponentiate,
  sumWithUnaryPlus,
  applyCompoundOperators,
  logGreeting
};