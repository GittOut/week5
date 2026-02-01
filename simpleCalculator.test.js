import multiply from './simpleCalculator.js';

function test(expected, received, comment) {
    if (expected === received || (expected !== expected && received !== received)) { //weird but handles NaN
        console.log(`ok ${comment}`);
    } else {
        console.log(`error ${comment}. Expected ${expected}, but received ${received}`);
    }
}

test(6, multiply(2, 3), "Multiplying 2 and 3 should return 6");

test(0, multiply(5, 0), "Multiplying 5 and 0 should return 0");

test(-6, multiply(-2, 3), "Multiplying -2 and 3 should return -6");
test(6, multiply(-2, -3), "Multiplying -2 and -3 should return 6");

//Test: Edge cases NaN, no numbers
test(NaN, multiply("hello", 3), "Multiplying string and number should return NaN");
test(NaN, multiply(null, 3), "Multiplying null and number should return NaN");   



