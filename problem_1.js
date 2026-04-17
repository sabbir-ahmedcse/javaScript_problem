function isEven(num) {
  return num % 2 === 0;
}

console.log(isEven(4)); // true
function findMax(arr) {
  return Math.max(...arr);
}

console.log(findMax([1, 5, 3, 9])); // 9

function sumArray(arr) {
  return arr.reduce((a, b) => a + b, 0);
}

console.log(sumArray([1, 2, 3, 4])); // 10

function isPalindrome(str) {
  return str === str.split('').reverse().join('');
}

console.log(isPalindrome("madam")); // true