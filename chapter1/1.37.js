function cont_frac(n, d, k) {
    function inner(count) {
        const next_count = count + 1;

        return next_count > k
        ? d(count)
        : d(count) + (n(next_count) / inner(next_count))
    }

    return n(1) / inner(1)
}

console.log(cont_frac(i => 1, i => 1, 11))


function iter_cont_frac(n, d, k) {
    function iter(result, count) {
  
        if (count === 0) {
            return n(1) / result;
        } else {
            const level = d(count) + (n(count+1)/d(count+1) / result);
            return iter(
                level,
                count-1
            )
        }
    }

    return iter(1, k-1);
}

console.log(iter_cont_frac(i => 1, i => 1, 11))