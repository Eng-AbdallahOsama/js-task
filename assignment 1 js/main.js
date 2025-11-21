// Q1 : 
// let x = "123"
// console.log(Number(x)+7); // Output: 130


// Q2 :
// function checkFalsy(value) {
//   if (!value) {
//     return "Invalid";
//   }
//   else{
// return value;
//   }
  
// }
// console.log(checkFalsy(0)); // Output: "Invalid"

// another solution : 
// let x = 0 ;
// if (x){
//     console.log("valid");

// }

// else{
//     console.log("Invalid"); // Output: "Invalid"
// }



// Q3 :
// for (let i = 1; i <= 10; i++) {
//   if(i%2===0){
//     continue;
//   }
//   else{
// console.log(i);
//   }
  
// }



// // Q4 :
// let arr = [1, 2, 3, 4, 5];
//   let evenNums =arr.filter((elem ) => {
// return elem % 2 === 0;
// })
// console.log(evenNums); // Output: [2, 4]



// Q5 :

// let arr1 = [1 ,2 ,3];

// let arr2 = [...arr1 ,4, 5, 6];
// console.log(arr2);







// Q6 :
// let num = 2;
// switch (num) {
//     case 1:
//       console.log("Sunday");
//    break;
//       case 2:
//       console.log("Monday");
//    break;
//       case 3:
//       console.log("Tuesday");
//    break;
//       case 4:
//       console.log("Wednesday");
//    break;
//       case 5:
//       console.log("Thursday");
//    break;
//       case 6:
//       console.log("Friday");
//    break;
//       case 7:
//       console.log("Saturday");
//     break;
//       default:
//         console.log("Invalid day");
//       break;
//   }
// // Output: "Monday"



// Q7 :
// let arr = ["a", "ab", "abc", "abcd", "abcde"];

//  let getLength = arr.map((elem) => {
//   return elem.length;
// });
// console.log(getLength);


// Q8 :
// function div(no){
// if (no%3===0 && no%5===0){
//     console.log("Divisible by both"); 
//   }
//   else{
//     console.log("Not divisible by both");
//   }
// }
// div(15); // Output: "Divisible by both"


// Q9 :
// const powerNo = (No) => {
//     return No ** 2;
// }
// console.log(powerNo(5)); // Output: 25


// Q10 :
// const person = { name: 'John', age: 25 };
// function getPersonInfo({ name, age }) {
//   return ` ${name} is ${age} years old`;
// }

// console.log(getPersonInfo(person)); // Output: "John is 25 years old"


// Q11 :

// function sum(...args) {
 
//     let total = 0;
//     for (let i = 0; i < args.length; i++) {
//         total += args[i];
//     }
//     return total;
// }

// const result = sum(1, 2, 3, 4, 5);
// console.log(result);  // Output: 15


// Q12 :
// function success(age){
//     return new Promise((resolve, reject) => {
//         setTimeout(()=>{
//             if(age >= 18){
//                 resolve("success")
//             } else {
//                 reject("failure")
//             }
//         }, 3000)
//     })
// }

// success(20).then(
//     (result) => {
//         console.log(result)
//     }
// ).catch(
//     (error) => {
//     console.log(error)
//     }
// )


// Q13 :

// function largest(arr) {
//     return Math.max(...arr)
// }
// console.log(largest([1, 3, 7, 2, 4]))



// Q14 :
// function getKeys(obj) {
//     return Object.keys(obj)
// }
// console.log(getKeys({ name: "John", age: 30 }))



// Q15 :
// function splitWords(string) {
//     return string.split(" ")
// }
// console.log(splitWords("The quick brown fox"))



