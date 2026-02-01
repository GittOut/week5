function format_name(first, last) {
    if (typeof first !== 'string' || typeof last !== 'string') {
        return null; //or "". Makes more sense here than NaN.
    }
    const cleanFirst = first.trim().replace(/\s+/g, ' '); //1 whitespace kept to prevent it becoming 1 word!
    const cleanLast = last.trim().replace(/\s+/g, ' ');
    return `${cleanLast}, ${cleanFirst}`;
}


export default format_name;

