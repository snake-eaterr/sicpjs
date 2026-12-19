function cont_frac(n, d, k) {
    function inner(count) {
        const next_count = count + 1;

        return next_count > k
        ? d(count)
        : d(count) + (n(next_count) / inner(next_count))
    }

    return n(1) / inner(1)
}

function Di(i) {
    return i % 3 === 2
        ? 2 * (i + 1) / 3
        : 1;
}

console.log(cont_frac(i => 1, Di, 15) + 2)