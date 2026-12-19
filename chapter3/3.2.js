function make_monitored(f) {
    let counter = 0;
    return m => {
        if (m === "how many calls") {
            return counter;
        } else if (m === "reset") {
            counter = 0;
            return;
        } else {
            counter = counter + 1;
            return f(m);
        }

    }
}