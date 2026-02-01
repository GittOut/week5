function divide(a, b) {
    if (b === 0) {
        throw new Error("Cannot divide by zero unless in a black hole");
    }
    return a / b;
}



export default divide;

