// console.log("hello world")
// console.log("this is first day of javascript")

// alert("this is from js!")

// document.write("i am from js")

// data types in js
// number, string, boolean, object, null, undefined

// console.log(2)
// console.log(typeof("hello"))

// console.log("hello")
// console.log(typeof("hello"))

// console.log(typeof(20.4)) 
// console.log(true)
// console.log(typeof(true))

// variables in js
// variable is just like a container that can hold or store a value

// let a = "this is thelonig paragraph inside the javascript file and this is the day 2 of the js series!"

// let fullName = "ram thapa"

// console.log(fullName)

// console.log(a)

// rules for declaring a variable
// 1. varibale name should not start with any special characters. eg:$,%#@ etc.
// 2. varibale names should not contains any keywords. eg: let, var, if, else, for, while, etc
// 3. variable name can contians underscore(_).
// 4. variable name should not contains any extra spaces. eg:full name


// initialization and decalration

// let a  // declaration
// a = 10 //initialization

// console.log(a)

// var, let, const

var a = 10
let b = 20
const c = 30

a = 20
b = 30
// c = 40

console.log(a)
console.log(b)
console.log(c)

// const -> does not allow to change its value.

// var -> functional scope
//  let, const -> block scope {}

let d = 100
{
    let d = 200
   console.log("indside :", d) 
}
console.log("outside: ",d)

function hello(){
    var e=10
    console.log("inside function: ",e)
}

hello()
console.log("outside function: ",e)

