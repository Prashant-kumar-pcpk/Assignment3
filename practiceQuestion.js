// Write a program to find largest number in an array 

const arr = [5,2,7,9,1,18];

const largest = Math.max(...arr);

console.log(largest);



// Second assignment: Write a program to count vowels in a string

const str = "Prashant kumar";

const count  = str.match(/[aeiou]/gi)?. length || 0;

console.log(count);