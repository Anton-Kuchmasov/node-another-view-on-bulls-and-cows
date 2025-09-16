/* eslint-disable no-console */
'use strict';

const readline = require('node:readline');

const { getBullsAndCows } = require('./modules/getBullsAndCows');
const { generateRandomNumber } = require('./modules/generateRandomNumber');
const { checkIsValidUserInput } = require('./modules/checkIsValidUserInput');

const terminal = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const numberToGuess = generateRandomNumber();

function play() {
  terminal.question('Guess a number! ', (userNumber) => {
    if (+userNumber === numberToGuess) {
      console.log(`You won! Guessed number is ${numberToGuess}`);
      terminal.close();

      return;
    }

    if (!checkIsValidUserInput(userNumber)) {
      console.log(`Please enter a correct 4-digit number!`);
    }

    const { bulls, cows } = getBullsAndCows(userNumber, numberToGuess);

    console.log(`Bulls: ${bulls}, cows: ${cows}`);
    play();
  });
}

play();
