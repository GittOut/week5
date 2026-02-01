import get_even_numbers from './listFilter.js';

function test(expected, received, comment) {
    if (expected.length !== received.length) {
        console.log(`ERROR ${comment}. Expected [${expected.join(', ')}], but received [${received.join(', ')}]`);
        return;
    }

    for (let i = 0; i < expected.length; i++) {
        if (expected[i] !== received[i]) {
            console.log(`ERROR ${comment}. Expected [${expected.join(', ')}], but received [${received.join(', ')}]`);
            return;  //important!!
        }
    }
    console.log(`OK, expected ${comment}, and received [${received.join(', ')}]`);
}


//Tests are all quite self-explantory this time:

test([2, 4], get_even_numbers([1, 2, 3, 4]), "Basic evens, expect [2,4]");

test([], get_even_numbers([1, 3, 5]), "No evens, expect []");

test([-2, 0, 2], get_even_numbers([-2, -1, 0, 1, 2]), "Negatives and zero, expect [-2,0,2]");

test([], get_even_numbers([]), "Empty, expect []");

test([], get_even_numbers("hello"), "Non-array, expect []");   




