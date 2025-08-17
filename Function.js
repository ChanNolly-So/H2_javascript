// 1: Function with Parameters and Return Value
// TODO:
// 1. Create a function called addNumbers that takes two numbers
// 2. Return the sum of those two numbers
function addNumbers(a,b){
    
    return a+b;
}
// 3. Call the function with any numbers and print the result
let num1=Math.floor(Math.random()*100)+1;
let num2=Math.floor(Math.random()*100)+1;
console.log("Random number:",num1,",",num2)
let result =addNumbers(num1,num2);
console.log("Result:",result);

// 2: Function without Parameters but with Return Value
// TODO:
// 1. Create a function called getRandomNumber that returns a random number between 1 and 10
// 2. Print the returned number
function getRandomNumber(){
    return Math.floor(Math.random()*10);
}
console.log(getRandomNumber());

// 3: Function with Parameters and No Return Value
// TODO:
// 1. Create a function called greetUser that takes a name as a parameter
// 2. Print "Hello, <name>!"
// 3. Call the function with any name
function greetUser(name){
    console.log(`Hello,${name}`);
}
greetUser("Taehyung");
// 4: Function that Calculates and Returns an Average
// TODO:
// 1. Create a function called calculateAverage that takes an array of numbers
// 2. Calculate the average and return it
// 3. Call the function with an array of numbers and print the result
function calculateAverage(scores) {
    let sum =0;
    for (let score of scores){
        
        sum += score;
    }
    let average= sum/scores.length;
    return average;
}
let array =[1,2,3];
console.log(calculateAverage(array));

// 5: Function with Default Parameters
// TODO:
// 1. Create a function called multiply that takes two numbers
// 2. If the second number is not provided, it should default to 2
// 3. Return the multiplication result
// 4. Call the function twice: once with two numbers and once with one number

function multiply (a,b=2){
    return a*b;
}
let result1= multiply(8,3);
console.log("Result1:",result1);
let result2=multiply(6);
console.log("Result2:",result2);

