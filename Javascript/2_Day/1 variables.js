"use strict"; //ye humein galtiyan krne se bchata hai 

                       // VARIABLE AND CONSTANTS

// Declare Variables in JavaScript with 4 Ways

// (a) Automatic Declaration  without using let or const
// x = 7;

// (b) Using var (Old Way)
//  var x = 5;

//  (c) Using let (Modern Way)
//  let x = 5;
//  Use let when the value can change later.

//   (d) Using const (Constant Value)
//  const pi = 3.14;
//  -> Use const when the value should not change.


// we can use single,double column or back tick (`) for variable 

// declare a variable
var firstname = 'bhanu';

// use a variable
console.log(firstname);

// change value
firstname = 'priya';
console.log(firstname);


// rules for naming variables

//  Identifiers (Variable Names) it is the name we give to function,variables etc 

// Rules for naming:

// 1. Can contain letters, digits, _, and $
// 2. Must begin with a letter, _ or $ (not a number)
// 3. Case-sensitive (carName ≠ CarName)

//  let carName = "Mustang";
//  Carname = "Mustang Shelby";
//  console.log(carName);
//  console.log(Carname);

// 4. Cannot use reserved keywords (like let, class, return)

// you cannot start with Number
// you can use only underscore_or dollar Symbol
// you cannot use spaces

// convention
// start with small letter and use camelcase

var b=10;
console.log(b ** 2);

// LET KEYWORD (declare variable)this doesnt let the same variable declare twice unlike var
let v=10;

// CONSTATNTS DECLARATION (that remain same)
const pi=3.14;
console.log(pi);

             /////////////////////////////////////////////////////////////////
             
// 6. Data Types in Variables

// Variables can store different types of data:

// const pi = 3.14;        // Number
// let name = "John Doe";  // String (text)
// let answer = 'Yes!';    // String with single quotes



// use "LET" if you want to redeclare ,, use "VAR" in old browser or if you want the variable globally and const and let are block scope ,,, const cannot be rredeclared

// type of declaration ,, 1. automatic declaration -> y = 10 ;
// 2.var   3.let   4.const  ,, function scope ,, block scope and global scope 