console.log("function in js")

// braking down the large program in to the smallar module that perform specific tasks.
// resuable code

// function declaration
function sum(a,b){  //(a,b) parameters
    console.log(a+b)
}

// calling the function
sum(4,5) //(4,5) arguments
sum(10,40)
sum(10,40)
sum(10,40)
sum(10,40)
sum(10,40)

// make a function that accepts a value and calcualte whether the value is odd or even

function oddEven(a){
    if(a%2==0) return "even number"
    return "odd number"
}

console.log(oddEven(41))


// types of function
// 1. function statement
// 2. function expression
// 3. Fat Arrow Function/ Arrow function

// function statement 
function hello(){
    console.log("i am function statement")
}
hello()

// function expression
let hi = function (){
    console.log("i am function expression")
}
hi()

// Fat Arrow function
let hello2 = ()=>{
    console.log("i am arrow function")
}
hello2


// write a program using function to find whether the number is exactaly divisible by 5 and 11 or not.

// game challenge-> make a rock paper scissor game as well using function, where user will pass both value in to the function.
// exmample: if user1 === "rock" and user 2 === "scissor" then user1 won.

// rock>scissor,   scissor>paper,   paper>rock

function game(user1, user2){
    if(user1 === user2) return "draw"

    if(user1==="rock" && user2==="scissor") return "user1 won"
    if(user1==="scissor" && user2==="paper") return "user1 won"
    if(user1==="paper" && user2==="rock") return "user1 won"

    return "user2 won"
}

console.log(game("paper", "scissor"))


// first order function
// hamle argument bata kunai function pass garxam

function fn(a){
    // console.log(a)
    a()
}

fn(
    ()=>{
        console.log("i am first class function")
    }
)

// higher order function
// yesto function jasle yata argumanet bata kunai function pas garx 
// or kunai euta function lai return garx vne tyo ho higher order function
function fn1(){
    return function hello(){
        console.log("i am higher order function")
    }
}
fn1()()

// closure
// yesto function jasle afno parent function ko kunai variable lai acccess garx vne tyo ho closure function.
function closure(){
    let a = 10
    return function hello(){
        console.log(a)
    }
}

closure()()

// hoisting
// function statement is hoisted but the arrow function is not hoisted.
hi2()

// function statement
function hi2(){
    console.log("i am hoisted")
}


hi3()
let hi3 = ()=>{
    console.log("i am arrow function")
}

