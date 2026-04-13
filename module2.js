// 1,,Write a program that prompts the user for five numbers and prints them in the reverse order they were entered
// (not reverse sorted). Print the result to the console.(2p)
// Save the numbers to an array, then use for-loop to iterate in reverse order.
// Do not use array.reverse() function.

const numbers = [];

for (let i = 0; i < 5; i++) {
  const num = Number(prompt("Enter a number:"));
  numbers.push(num);
}

console.log("Numbers in reverse order:");
for (let i = numbers.length - 1; i >= 0; i--) {
  console.log(numbers[i]);
}
//2,, Write a program that asks the user for the number of participants. After this, the program asks for the names
// of all participants. Finally, the program prints the names of the participants on the web page in an ordered
// list (<ol>) in alphabetical order.

const count = Number(prompt("Enter number of participants:"));
const names = [];

for (let i = 0; i < count; i++) {
  names.push(prompt("Enter participant name:"));
}

names.sort();

const ol = document.createElement("ol");

for (let name of names) {
  const li = document.createElement("li");
  li.textContent = name;
  ol.appendChild(li);
}

document.body.appendChild(ol);


//3,, Write a program that asks for the names of six dogs. The program prints dog names to unordered list <ul> in
// reverse alphabetical order.

const dogs = [];

for (let i = 0; i < 6; i++) {
  const name = prompt("Enter dog name:");
  dogs.push(name);
}

dogs.sort().reverse();

const ul = document.createElement("ul");

for (let dog of dogs) {
  const li = document.createElement("li");
  li.textContent = dog;
  ul.appendChild(li);
}

document.body.appendChild(ul);

//4,, Write a program that asks the user for numbers until the user gives zero. The given numbers are printed in the
// console from the largest to the smallest

const nums = [];

while (true) {
  const num = Number(prompt("Enter a number (0 to stop):"));
  if (num === 0) break;
  nums.push(num);
}

nums.sort((a, b) => b - a);

console.log("Numbers from largest to smallest:");
for (let n of nums) {
  console.log(n);
}

//5,, Write a program that prompts the user for numbers. When the user enters one of the numbers previously entered,
// the program will announce that the number has already been given and stops its operation and then prints all the
// given numbers to the console in ascending order

const values = [];

while (true) {
  const num = Number(prompt("Enter a number:"));

  if (values.includes(num)) {
    console.log("Number already given. Stopping...");
    break;
  }

  values.push(num);
}

values.sort((a, b) => a - b);

console.log("Numbers in ascending order:");
console.log(values);

//6,, Write a function that returns a random dice roll between 1 and 6. The function should not have any parameters.
// Write a main program that rolls the dice until the result is 6. The main program should print out the result of
// each roll in an unordered list

function rollDice() {
  return Math.floor(Math.random() * 6) + 1;
}

const ul1 = document.createElement("ul");

let result;
do {
  result = rollDice();

  const li = document.createElement("li");
  li.textContent = result;
  ul1.appendChild(li);

} while (result !== 6);

document.body.appendChild(ul1);

// Modify the function above so that it gets the number of sides on the dice as a parameter. With the modified
// function you can for example roll a 21-sided role-playing dice. The difference to the last exercise is that the
// dice rolling in the main program continues until the program gets the maximum number on the dice, which is asked
// from the user at the beginning

function rollDice(sides) {
  return Math.floor(Math.random() * sides) + 1;
}

const sides = Number(prompt("Enter number of sides on the dice:"));

const ul2 = document.createElement("ul");

let roll;
do {
  roll = rollDice(sides);

  const li = document.createElement("li");
  li.textContent = roll;
  ul2.appendChild(li);

} while (roll !== sides);

document.body.appendChild(ul2);