let state = 1;
function f(n) {


    const res = n + state;
    state = state - n;
    return res
}

/*
1 + 
-2 + 2

*/