let randomnumber = Math.floor(Math.random() * 100) + 1;

const submit = document.querySelector('#subt');
const userinput = document.querySelector('#guessField');
const guesses = document.querySelector('.guesses');
const remaining = document.querySelector('.lastResult');
const loworhi = document.querySelector('.lowOrHi');
const resetbutton = document.querySelector('#reset');

let guesscount = 1;
let previousguess = [];

let playgame = true;

if (playgame) {
    submit.addEventListener('click', function (e) {
        e.preventDefault();

        const guess = parseInt(userinput.value);

        validateguess(guess);
    });
}

function validateguess(guess) {

    if (isNaN(guess) || guess < 1 || guess > 100) {

        alert('Please enter a valid number between 1 and 100');

    }
    else if (guesscount > 10) {

        displayguess(guess);

        displaymessage(`Game Over! The number was ${randomnumber}`);

        endgame();

    }
    else {

        checkguess(guess);

    }
}

function checkguess(guess) {

    displayguess(guess);

    if (guess === randomnumber) {

        displaymessage('🎉 Congratulations! You got it right!');

        endgame();

    }
    else if (guess < randomnumber) {

        displaymessage('📉 Too low! Try again!');

    }
    else {

        displaymessage('📈 Too high! Try again!');

    }
}

function displayguess(guess) {

    userinput.value = '';

    previousguess.push(guess);

    guesses.innerHTML =
        `Previous guesses: ${previousguess.join(', ')}`;

    remaining.innerHTML =
        `${11 - guesscount}`;

    guesscount++;
}

function displaymessage(message) {

    loworhi.innerHTML = `<h3>${message}</h3>`;
}

function endgame() {

    userinput.disabled = true;

    submit.disabled = true;

    resetbutton.style.display = 'inline-block';
}

resetbutton.addEventListener('click', function () {

    randomnumber = Math.floor(Math.random() * 100) + 1;

    guesscount = 1;

    previousguess = [];

    userinput.value = '';

    userinput.disabled = false;

    submit.disabled = false;

    guesses.innerHTML = '';

    remaining.innerHTML = '10';

    loworhi.innerHTML = '';

    resetbutton.style.display = 'none';
});