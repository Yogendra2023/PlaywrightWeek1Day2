function checkNumber(x) {
    if (x > 0) {
        return "Positive";
    } else if (x < 0) {
        return "Negative";
    } else {
        return "Zero";
    }
}

console.log(checkNumber(5))
console.log(checkNumber(-3))
console.log(checkNumber(0))