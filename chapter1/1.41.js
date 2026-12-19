function double(f) {
    console.log("2x")
    return x => f(f(x));
}

function inc(x) {
    return x + 1;
}

const x = double(double(double))(inc)(5);

console.log(x)