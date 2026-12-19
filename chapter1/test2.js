function logit(mod, mult) {
    for (let i = 1; i < 30; i++) {
        const product = i*mult;
        console.log(`${i} * ${mult} = ${product}; --> ${product % mod}\n`);
    }
}

logit(5, 2);