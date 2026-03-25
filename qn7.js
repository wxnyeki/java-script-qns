let a = 27
let b = 57
let c = 87

let last1 = a % 10
let last2 = b % 10
let last3 = c % 10

if (last1 === last2 && last2 === last3) {
    console.log("The last digits are the same")
} else {
    console.log("The last digits are not the same")
}