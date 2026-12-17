// console.log("string in js")

// let a = "hello"
// let b = "world"

// console.log(a+b) //concatination
// console.log("the value of a is ",a)
// console.log("the value of b is ",b)

// console.log("the value of a is",a," and the value of b is ",b)


// task 1:
// let first = "rahul"
// let last = "thapa"
// let f1 = "hari"
// let f2 = "krishna"
// rahul is my first name and thapa is my last name and my friends are hari and krishna.

// console.log(a," is my first name and",b," is my last name and my friends are", f1," and", f2,".")

// template literal
// console.log(`${first} is my first name and ${last} is my last name and my friends are ${f1} and ${f2}.`)


// indexing
// let name = "hello world"
// console.log(name[8])
// console.log(name[1])
// console.log(name[5])

// methods of string
// let a = "hello world"
// console.log(a.toUpperCase())
// a.toUpperCase()
// 'HELLO WORLD'
// a.toLowerCase()
// 'hello world'
// a.indexOf("r")
// 8
// a.length
// 11
// a.replace("w","h")
// 'hello horld'
// a.slice(1,4)
// 'ell'
// a.startsWith("h")
// true
// a.includes("z")
// false


// operators in javascript
// 1. Arithmetic operator
// 2. Comparision operator
// 3. Assiginmnet operators
// 4. logical operators
// 5. unary operatos

// 1. Arithmetic operatos
// addTransitionType    +
// subtraction          -
// multiplication       *
// division             /
// modulo division      % (gives us the remainder)
// power/exponential    **


// console.log(5**3)  


// 2. comparision operators
// ==  double is equal to
// === triple is equal to or strickly comparision
// > less than
// < greater than
// >= less than and is equal to
// <=  greater than and is equal to
// !=  not equal to

// console.log(2==="2")  // == checks the vlaue only but === checks the value and types also
// console.log(5<=5)
// console.log(5!=2)

// 3. assignmnet operators
// =
// +=
// -=
// *=
// /=
// %=

// let a = 5
// // a=a-2
// a/=2
// console.log(a)


// 4. logical operators
// &&   Logical AND (if both conditions are true then it return true otherwise false)

// ||   Logical OR  (if any of the conditions are true then it return true otherwise false)

// !    Logical NOT (compliment i.e, true becomes false and false becomes true)


// let a = 10
// let b = 20

// console.log(a==10 || b==0)
// true || false
// true

// console.log(!false)

// console.log(true || false)

// 5. unary opertors
// ++   increment
// --   decrement
// a++  post increment
// ++a  pre increment
// a--  post decrement
// --a  pre decrement

let a = 10

// console.log(++a)  pre increment
console.log(a++) //post increment
console.log(a)

let b = 20
b++
console.log(b)

let x = 10
let y = x++
console.log(x,y)