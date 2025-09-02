//problem: Find the sum of numbers in a list.
class Calculator {
    constructor(a, b, operation) {
        this.a = a
        this.b = b
        this.operation = operation
    }

    calculate() {
        if (this.operation === "add") {
            return this.a + this.b
        } else if (this.operation === "subtract") {
            return this.a - this.b
        } else if (this.operation === "multiply") {
            return this.a * this.b
        } else if (this.operation === "divide") {
            if (this.b === 0) {
                return "Can't divide by zero"
            }
            return this.a / this.b
        } else {
            return "Unknown operation"
        }
    }
}

// testing
let c1 = new Calculator(10, 5, "add")
console.log(c1.calculate())   // 15

let c2 = new Calculator(20, 4, "divide")
console.log(c2.calculate())   // 5

let c3 = new Calculator(7, 3, "multiply")
console.log(c3.calculate())   // 21

let c4 = new Calculator(9, 2, "subtract")
console.log(c4.calculate())   // 7
