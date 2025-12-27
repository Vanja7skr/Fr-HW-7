// task 1
let numbers = [5, 8, 12];
numbers[1] = 10;
console.log(numbers);

// task 2
let strings = ["один", "два", "три"];
strings[3] = "чотири";
console.log(strings);

// task 3
let arr = [3, 7, 12, 5, 9];
let sum = 0;
for (let i = 0; i < arr.length; i++) {
  sum = sum + arr[i];
}
console.log(sum);

// task 4
let fiveNumbers = [2, 4, 6, 8, 10];
for (let i = 0; i < fiveNumbers.length; i++) {
  console.log(fiveNumbers[i]);
}

// task 5
let fiveStrings = ["кіт", "собака", "папуга", "слон", "крокодил"];
for (let i = 0; i < fiveStrings.length; i++) {
  if (fiveStrings[i].length > 5) {
    console.log(fiveStrings[i]);
  }
}

// task 6
let tenNumbers = [23, 45, 12, 67, 34, 89, 5, 78, 56, 90];
let max = tenNumbers[0];
for (let i = 0; i < tenNumbers.length; i++) {
  if (tenNumbers[i] > max) {
    max = tenNumbers[i];
  }
}
console.log(max);

// task 7
let numbers2 = [15, 22, 31, 44, 57, 68, 73, 82, 91, 100];
for (let i = 0; i < numbers2.length; i++) {
  if (numbers2[i] % 2 === 0) {
    console.log(numbers2[i]);
  }
}
