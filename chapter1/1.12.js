function pascal(row, col) {
    return col === 0 || col === row
    ? 1 
    : pascal(row - 1, col - 1) +
    pascal(row - 1, col);
}

console.log(pascal(0, 5));