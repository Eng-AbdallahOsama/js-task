// 1.

// for Each

// Works only on arrays
// you cannot use break, continue, or await
// Callback function required

// for of

// Works on any iterable (arrays, strings, maps, sets)
// ou can use break, continue, or await
// Use it when you need to stop the loop early or work with async code


// 2.

// Hoisting
// JavaScript moves declarations to the top of the scope

// ex:
// console.log(a);
// var a = 5;
// output will be undefined

// TDZ
// Let/const exist but cannot be used before declaration

// ex:
// console.log(b);
// let b = 10;
// output will be Error: Cannot access 'b' before initialization

// 3.

// == compares the value only while === compares value and type

// 4.

// how try-catch works
// The try block contains code that might throw an error If an error occurs execution go immediately to the catch block

// why it is important
// becouse it prevents the program from crashing

// 5.

// Conversion

// when you convert types manually
// ex:
// Number("123") or String(10)

// Coercion

// when javascript automatically converts types
// ex:
// "5" - 3 = 2 automatically converts the string "5" into number
// 1 + "2" = "12" automatically converts the number 1 into string