import { pair } from "sicp"
function iterative_improve(is_good_enough, improve) {
    function solve(guess) {
        return is_good_enough(guess)
        ? improve(guess)
        : solve(improve(guess));
    }
    return solve;
}


function average(x, y) {
    return (x + y) / 2;
}
function sqrt(x) {
    return iterative_improve(
        guess => Math.abs(square(guess) - x) < 0.001,
        guess => average(guess, x / guess)
    )(1);
}

const tolerance = 0.00001;
function fixed_point(f, first_guess) {
    function improve_guess(guess) {
        return f(guess);
    }


    return iterative_improve(
        guess => Math.abs(guess - improve_guess(guess)) < tolerance,
        guess => improve_guess(guess),
    )(first_guess);
}

console.log(fixed_point(Math.cos, 1))