// blackjack.js
let cardOne = 7;
let cardTwo = 5;
let sum = cardOne + cardTwo;
let cardOneBank = 7;
let cardTwoBank = 5;
let cardThreeBank = 3;

let cardThree = 7;
sum += cardThree;
const getRandom = () => { return Math.floor(Math.random() * 10) + 1; };

console.log(`You have ${sum} points`);
let bankSum = cardOneBank + cardTwoBank + cardThreeBank;
if (bankSum <= 17)
{
    bankSum += getRandom();
}
console.log(`Bank has ${bankSum} points`);
if (sum > 21) {
console.log('Player lost');
}
else if (bankSum > 21)   {
    console.log('Player wins');
}


else if (bankSum == sum) {
console.log('Draw');
}
else if (bankSum > 21 || (sum <= 21 && sum > bankSum)) {
console.log('Player wins');
} else {
console.log('Player lost');
}