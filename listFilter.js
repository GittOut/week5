
function get_even_numbers(input_list) {
    function isEven(num) {
        return typeof num === 'number' && num % 2 === 0;
    }
    if (!Array.isArray(input_list)) {
        return [];
    } else {  
        return input_list.filter(isEven);
    }
}


export default get_even_numbers;

