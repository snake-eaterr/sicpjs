const my_map = new Map();


function A(x, y) {
    const key = `${x}-${y}`;
    if (my_map.has(key)) {
        return my_map.get(key);
    }

    if (y === 0) {
        return 0;
    } else if (x === 0) {
        return 2 * y;
    } else if (y === 1) {
        return 2;
    } else {
        const new_x = x - 1;
        const new_y = y - 1;
        const key = `${new_x}-${new_y}`;
        if (my_map.has(key)) {
            return A(x, my_map.get(key));
        }

    }
        
    

    const value = y === 0
           ? 0
           : x === 0
           ? 2 * y
           : y === 1
           ? 2
           : A(x - 1, A(x, y - 1));
    if (!my_map.has(key)) {
        my_map.set(key, value);
    }
    return value;
}


console.log(A(2, 5));