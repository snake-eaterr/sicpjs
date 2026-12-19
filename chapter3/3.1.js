function make_accumulator(x) {
    return added => {
        x = x + added;
        return x
    }
}