function tan_cf(x, k) {
    function square(n) {
        return n * n;
    }
    function inner(count) {
        return count > k
        ? square(x)
        : count - (square(x) / inner(count + 2))
    }
    return x / inner(1)
}