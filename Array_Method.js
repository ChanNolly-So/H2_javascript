//Ex for Array-Method
//Group-10 JavaScript Week2

// 1: Add and Remove Fruits
let fruits = ['apple', 'banana'];
// TODO: 
// 1. Add "mango" to the end
fruits.push(`mango`);
// 2. Remove the last fruit and store it in a variable
let removedfruit = fruits.pop();
// 3. Print the removed fruit and the updated array
console.log("Removed Fruit:",removedfruit);
console.log("Updated fruit:",fruits);

// 2: Insert at Beginning
let colors = ['red', 'green'];
// TODO: 
// 1. Add "blue" and "yellow" to the beginning
colors.unshift('blue','yellow');
// 2. Remove the first element and store it in a variable
let removedColor= colors.shift();
// 3. Print the removed color and the updated array
console.log("Removed Color:",removedColor);
console.log("Updated Color:",colors);

// 3: Join Fruits into String
fruits = ['apple', 'banana', 'orange'];
// TODO: 
// 1. Join all fruits into a single string separated by " - "
let fruitString = fruits.join('-');
// 2. Print the string
console.log("String:",fruitString);

// 4:  Replace Middle Elements
let numbers = [1, 2, 3, 4, 5];
// TODO:
// 1. Use splice() to replace 2nd and 3rd elements with 99 and 100
numbers.splice(1,2, '99','100');
// 2. Print the updated array
console.log("Updated Number:",numbers);

// 5: Combine and Sort
let arr1 = ['banana', 'apple'];
let arr2 = ['mango', 'pear'];
// TODO:
// 1. Combine arr1 and arr2 into one array
let combined= arr1.concat(arr2);
// 2. Sort the combined array alphabetically
combined.sort();
// 3. Print the sorted array
console.log("Sort:",combined);

// 6: Flatten and Reverse
let nested = [1, [2, [3, 4]], 5, [6, 7]];
// TODO:
// 1. Flatten the array completely
let flatArray=nested.flat(2);
// 2. Reverse the flattened array
flatArray.reverse();
// 3. Print the final array
console.log("Final array",flatArray);
