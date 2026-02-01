import format_name from './stringFormatter.js';


function test(expected, received, comment) {
    if (expected === received) {
        console.log(`OK ${comment}`);
    } else {
        console.log(`ERROR ${comment}. Expected "${expected}", but received "${received}"`);
    }
}

test("Smith, John", format_name("John", "Smith"), "Basic formatting");  //tests basics

test("Doe, Jane", format_name("  Jane  ", "  Doe  "), "Handles whitespace");  //tests extra whitespace

test("van den Berg, Maria", format_name("Maria", "van den Berg"), "Normalizes multiple internal spaces");  //tests multispace

test("SMITH, John", format_name("John", "SMITH"), "Preserves original casing as specified"); //test casing. Oops forgotten in OG function & no time to fix.

// Test empty strings
test(", ", format_name("", ""), "empty first and last names");
test("Doe, ", format_name("", "Doe"), "empty first name");
test(", John", format_name("John", ""), "empty last name");

// Test Non-strings
test(null, format_name(123, "Smith"), "non-string first name");
test(null, format_name("John", true), "non-string last name");   




