// day 1

// console.log("Hello, World!");
// alert("Welcome to JavaScript!");


// //variable
// const student = {
//     name: "Alice",
//     age: 20,
//     major: "Computer Science"

// }

// //update property
// student.age = student.age + 1;
// student["major"] = "Mathematics";




// console.log(student); //object
// console.log(student.name); //Alice
// console.log(student["major"]); //Computer Science
// console.log(student.age); //21


// //   operates
// // + - * / % ++ -- 

// // post pre increment ir decrement a++ a-- ++a --a also called unary operators

// // == === != !== > < >= <= also called relational operators

// // && || ! also called logical operators

// //=+= -= *= /= also called assignment operators

// //comparison operators



// //conditional statements


// let mode = "dark";
// let Color;

// if (mode === "dark") 
// [
//     Color = "black"
// ]
// else if (mode === "light"
// )
// {
//     Color = "white"
// }
// else if (mode === "blue"){
//     Color = "blue"
// }
// else {
//     Color = "default"
// }
// console.log(Color);


// let age = 20;
// age = 18 ? "eligible" : "not eligible";
// console.log(age);



// //input  : prompt() function is used to take input from user it returns a string
// let mean = prompt("Enter your name:");
// console.log("Hello, " + mean + "!");





// // for loop
// for (let i = 1; i <= 10; i++) {
//     console.log("Iteration  harsh");
// }

// // while loop
// let count = 1;
// while (count <= 5) {
//     console.log("Count: " + count);
//     count++;
// }



// // do while loop
// let num = 1;
// do {
//     console.log("Number: " + num);
//     num++;
// }while (num < 10);



// // for of loop : use to iterate over iterable objects like arrays and strings
// const fruits = ["apple", "banana", "cherry"];
// for (const fruit of fruits) {
//     console.log(fruit);
// }


// let size = 0;
// str = "apple";
// for (i of str) {
//     console.log(i);
//     size++;
// }
// console.log("size of string is " + size);





// // for in loop : use to iterate over the properties of an object
// const person = {
//     name: "John",
//     age: 30,
//     city: "New York"
// }
// for (const key in person) {
//     console.log(key + ": " + person[key]);
// }


// practice problem

// for (let i = 0; i <= 100; i++) {
//     if (i % 2 === 0)
//     {
//         console.log(i + " is even number");
//     }
// }




// day 2



// // string : string is a sequence of characters in javascript string are immutable cannot be changed but can be reassigned

// let obj = {
//     name: "harsh",
//     age: 21
// };

// // template literals : use backticks ` ` to create a string and can embed expressions using ${expression}

// console.log(`My name is ${obj.name} and I am ${obj.age} years old.`); //My name is harsh and I am 21 years old.


// let str = `hello`;
// let str1 = 'hello';

// console.log(str.length); 
// console.log(str.toUpperCase());
// console.log(str.toLowerCase());
// console.log(str.includes("e"));
// console.log(str.indexOf("l"));
// console.log(str.slice(1, 4));
// console.log(str.replace("h", "H"));
// console.log(str.charAt(2));
// console.log(str.split(""));
// console.log(str.concat(" world"));
// console.log(str.startsWith("h"));
// console.log(str.endsWith("o"));
// console.log(str.trim());
// console.log(str.repeat(3));
// console.log(str.substr(1, 3));

// // type of string
// console.log(typeof str);
// console.log(str + str1);


// practice question

// let name = prompt("Enter your Full_Name : ");

// console.log(`@ ${name} ${name.length} `);



// array : array is a collection of items in javascript array are mutable can be changed and can be reassigned and  array are mutable can be changed and can be reassigned and array are zero indexed

// let names = ["harsh", "raj", "anti", "deep"];

// console.log(names[3]);

// // iterate : it is used to access each element of the array and also use in string objects

// for (let i = 0; i < names.length; i++){
//     // console.log(names[i]);\
//     if (names[i] === "anti") {
//         console.log("name found");
//         break;
//     }

// }


// array methods : push(), pop(), shift(), unshift(), splice(), slice(), indexOf(), includes(), join(), concat(), reverse(), sort(), forEach(), map(), filter(), reduce()


// let fruits = ["apple", "banana", "cherry"];

// console.log(fruits.push("orange")); //add element at the end
// console.log(fruits.pop()); //remove element from the end

// //practice problem

// // let marks = [45, 67, 80, 90, 23];
// // let sum = 0;
// // for (let i = 0; i < marks.length; i++) {
// //     sum += marks[i];
// // }
// // console.log("sum of marks is " + sum);


// let items = [250, 300, 450, 600, 700]


// for (let i = 0; i < items.length; i++) {
//     console.log("original price: " + items[i]);
//     let discount = items[i] / 10;
//     items[i] -= discount;
//     console.log("discount price " + items[i]);
// }


// functions : function is a block of code that can be reused and can be called multiple times

// let name = prompt("Enter your name: ");

// function greet() {
//     console.log("Hello, " + name + "!");
// }

// greet();


// return : function can return a value using return statement it is a used to exit from the function and return a value to the caller and only one return statement can be used in a function

// function add(a, b) {
//     //local variable of function in which a and b are parameters
//     return a + b;
// }
// let sum = add(5, 10);
// console.log("sum is " + sum);


// // arrow function : it is a shorter syntax for writing function it does not have its own this keyword and cannot be used as a constructor


// const multiply = (x, y) => {
//     return x * y;
// }
// let product = multiply(5, 10);
// console.log("product is " + product);




// practice problem

// function vowelCount(str) {
//     let count = 0;
//     for(const char of str) {
//         if ("aeiou".includes(char)){
//             count++;
//         }
//     }
//     // console.log("Number of vowels: " + count);
//     return count;

// }



// ForEach method : it is used to iterate over the array and execute a function for each element of the array use --> array.forEach(function(currentValue, index, array) { //currentValue : current element of the array

// callback function : function that is passed as an argument to another function and is executed inside that function in each element of the array

// function abc(){
//     console.log("Hello, World!");
// }

// function myFunc(abc) {
//     return abc;

// }

// myFunc(abc)(); //this is callback function




// let arr = [1, 2, 3, 4, 5];

// let arr = ["harsh", "raj", "anti", "deep"];

// // arr.forEach(function printval(val){  //ForEach automatically takes current value as argument and runs for each element of array
// //     console.log("value is " + val);
// // });


// arr.forEach((val,idx) => {
//     console.log("value is " + val.toUpperCase(), idx);
// });


// ForEach method : is the high order function that takes a callback function as an argument and executes that function for each element of the array it does not return anything

// high order function : function that takes another function as an argument , parameter or returns a function as a result


// practice problem

// let num = [1, 2, 3, 4, 5];

// num.forEach((val) => {
//     // squ.push(val * val);
//     console.log(val * val);

// });

// let calsqu = (n) =>{
//     console.log(n * n);
// };

// num.forEach(calsqu);
// //length of array is not start from 0 it start from 1
// console.log(num.length);


// practice problem 
// let arr = [10, 20, 30, 40, 50];

// arr.forEach((val, idx) => {
//     console.log(val*val); //arr**2
// });


// var sum = function(num1, num2) {
//     return num1 + num2;
// };


//map method : it is used to create a new array by applying a function to each element of the original array it returns a new array and does not modify the original array --> array.map(callback(currentValue, index, array) { //currentValue : current element of the array


// let numbers = [1, 2, 3, 4, 5];

// let newarr = numbers.map((val) => {
//     return val**2;
// });
// console.log(newarr); 

// filter method : it is used to create a new array by filtering the elements of the original array based on a condition it returns a new array and does not modify the original array --> array.filter(callback(currentValue, index, array) { //currentValue : current element of the array

// let numbers = [1, 2, 3, 4, 5];

// let evenarr = numbers.filter((val) => {
//     return val % 2 === 0;
// });
// console.log(evenarr); 


// reduce method : it is used to reduce the array to a single value by applying a function to each element of the array it returns a single value and does not modify the original array --> array.reduce(callback(accumulator, currentValue, index, array) { //accumulator : accumulated value

// let numbers = [1, 2, 3, 4, 5];
// let sum = numbers.reduce((acc, val) => { //accumulator and currentValue : current element of the array and acc is initial value
//     return acc + val;
// });
// console.log(sum); 


// practice problem

// let marks = [45, 67, 80, 90, 23, 93, 88, 76, 54, 81];

// let sum = marks.filter((val) => {
//     return val >= 80;
// });
// console.log(sum);


// let n = prompt("Enter a number: ");

// let arr = [];

// for (let i = 1; i <= n; i++) {
//     arr[i - 1] = i; //arr[0] = 1, arr[1] = 2, arr[2] = 3
// }
// console.log(arr);




//nested function : function inside a function

// function greet(name) {
//     return function() {
//         console.log("Hello, " + name + "!");
//     };
// }

// const greetAlice = greet("Alice");  // returns inner function
// greetAlice();                   


// function outer() {
//     return function inner() {
//         return "Hello from the nested function!";
//     };
// }

// const sayHello = outer();   // outer() returns inner
// console.log(sayHello());    



