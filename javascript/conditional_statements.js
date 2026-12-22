console.log("conditional statements")
// if
// if else
// if else if
// switch
// break
// return
// conditional rendering/ternary operator

let age = 20

// if(condition){
//     statement
// }
console.log(20>=18)

if(age>=18){
    console.log("you can vote")
} else{
    console.log("you cannot vote")
}

// ternary operator ?
age>=18?console.log("you can vote"):console.log("you cannot vote")

// even number-> any numbers that can be exctally divisible by 2.
// i.e. num%2===0 , is even number

// let num = 11
// // console.log(num % 2)
// if(num % 2===0){
//     console.log("this is even number")
// }else{
//     console.log("this is odd number")
// }

let num = 10

if(num%5===0 && num%11===0){
    console.log("the number can divisible by 5 and 11")
}else{
    console.log("number cannot divisible by 5 and 11")
}

// 80->A 
// 70->B
// 60->C
// 40->F

let marks = 50
if(marks>=80){
    console.log("A")
}else if(marks>=70){
    console.log("B")
}else if(marks>=60){
    console.log("C")
}else{
    console.log("F")
}

// switch case
let day = 5

switch(day){
    case 1:
        console.log("Sunday")
        break;
    case 2:
        console.log("Monday")
        break;
    case 3:
        console.log("tuesday")
        break;
    
    default:
        console.log("Invalid number")
}


