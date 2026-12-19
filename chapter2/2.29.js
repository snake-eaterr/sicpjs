import { head, is_null, is_number, list, is_pair, tail, pair } from "sicp";
console.log(list(null))

/* 
[left, right]
*/
function make_mobile(left, right) {
    return pair(left, right);
}


/* 
[length, structure]
*/
function make_branch(length, structure) {
    return pair(length, structure);
}


function left_branch(m) {
    return head(m);
}

function right_branch(m) {
    return tail(m);
}

function branch_length(b) {
    return head(b);
}

function branch_structure(b) {
    return tail(b);
}




function branch_weight(branch) {
    const structure = branch_structure(branch);

    return is_pair(structure)
        ? total_weight(structure)
        : structure;
}

function total_weight(mobile) {
    return branch_weight(left_branch(mobile))
         + branch_weight(right_branch(mobile));
}


function is_balanced(mobile) {
    if (!is_pair(mobile)) return true;

    const l = left_branch(mobile);
    const r = right_branch(mobile);

    const ll = branch_length(l);
    const ls = branch_structure(l);

    const rl = branch_length(r);
    const rs = branch_structure(r);

    const lw = branch_weight(l);
    const rw = branch_weight(r);


    return ll * lw === rl * rw && is_balanced(ls) && is_balanced(rs);
}