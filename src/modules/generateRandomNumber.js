'use strict';

/**
 * Generate a random 4-digit number that does not start with 0
 * and does not contain any duplicate digits.
 *
 * @return {number} A random 4-digit number
 */

function getRandomUniqueDigit(existingNumber) {
  let digit = Math.floor(Math.random() * 10);

  if (!existingNumber.length && digit === 0) {
    digit = 1 + Math.floor(Math.random() * 9);
  }

  if (existingNumber.toString().includes(digit.toString())) {
    return getRandomUniqueDigit(existingNumber);
  }

  return digit;
}

function generateRandomNumber() {
  let resultString = '';

  while (resultString.length < 4) {
    resultString += getRandomUniqueDigit(resultString);
  }

  if (resultString[0] === 0) {
    resultString[0] = 1;
  }

  return Number(resultString);
}

module.exports = {
  generateRandomNumber,
};
