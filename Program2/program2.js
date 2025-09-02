// defines class name odd series
class OddSeries {
    // The constructor runs when we create a new OddSeries object
    constructor(n) {
        this.n = n; //store the value of 'n'and  how many odd numbers to print
    }
    //method to genrate the odd number
    generate() {
        let numbers = [];
        let current = 1;
      // Loop runs 'n' times because we want 'n' odd numbers
        for (let i = 0; i < this.n; i++) {
            numbers.push(current);
            current += 2; // go to next odd number
        }
// Join all numbers with a comma and return as a string
        return numbers.join(", ");
    }
}

// print series for a = 1 to x
let x = 10; // You can change this to any number you want

for (let i = 1; i <= x; i++) {
    let series = new OddSeries(i).generate();
    console.log(`Input a = ${i} → ${series}`);
}
