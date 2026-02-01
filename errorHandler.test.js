import divide from './errorHandler.js';


function test(expected, received, comment) {
    if (expected === received) {
        console.log(`OK ${comment}, received: ${received}`);
    } else {
        console.log(`ERROR ${comment}. Expected ${expected}, but received ${received}`);
    }
}




test(5, divide(10, 2), "10 / 2 = 5, should be 5");


//Test Division by zero 
try {
    divide(10, 0);
    console.log("error, failed division by 0 test!");
} catch (e) {
    console.log("ok, throws error when dividing by 0");
}


//simply test negatives
test(-3, divide(-6, 2), "-6 / 2 = -3, should be -3");

//Test Decimal result
test(1.5, divide(3, 2), "3 / 2 = 1.5, should be 1.5");



