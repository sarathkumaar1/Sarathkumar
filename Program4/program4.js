// Problem: Count how many numbers in the list are divisible by numbers 1-9

// Our input list
let numbers = [1, 2, 8, 9, 12, 46, 76, 82, 15, 20, 30]

// We'll store the result in an object
let result = {} 

// Loop through numbers from 1 to 9
for (let i = 1; i <= 9; i++) {
    let count = 0 
    
    // Check each number in the list
    for (let num of numbers) {
        if (num % i === 0) {
            count++ 
        }
    }
    
    // Store the count in our result object
    result[i] = count
}

// Print the result
console.log(result)
