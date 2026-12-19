
// statistical properties.
const m = 200560490131;
const a = 1103515245;
const b = 12345;

function rand_update(x) {
    return (a * x + b) % m;
}
const random_init = 123456789;
function make_rand() {
    let x = random_init;
    return (m) => {
        if (m === "generate") {
            x = rand_update(x);
            return x;
        } else if (m === "reset") {
            return (new_value) => x = new_value;
        }
    };
}