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
// exmample: if user1 === "rock" and user 2 === "scissor" then user1 won