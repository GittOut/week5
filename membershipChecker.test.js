import is_adult from './membershipChecker.js';


function test(expected, received, comment) {
    if (expected === received) {
        console.log(`OK ${comment}, received: ${received}`);
    } else {
        console.log(`ERROR ${comment}. Expected ${expected}, but received ${received}`);
    }
}
//IMPORTANT: OOPS I forgot to console.log the actual output values in the first 2 tests!!

test(true, is_adult(18), "18 is adult");

test(true, is_adult(25), "25 is adult");

test(false, is_adult(16), "16 should be false, not adult");

test(false, is_adult(0), "0 yo is not adult");

//Test negative age
test(false, is_adult(-5), "Negative age. Should be false but better extra code");

//Test non-numeric input
test(false, is_adult("hello"), "Non-numeric input should result in false.");
test(false, is_adult(null), "Null input should return false");




