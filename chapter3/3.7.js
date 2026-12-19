import { error } from "sicp";

function make_account(balance, password) {
    function withdraw(amount) {
        if (balance >= amount) {
            balance = balance - amount;
            return balance;
        } else {
            return "Insufficient funds";
        }
    }
    function deposit(amount) {
        balance = balance + amount;
        return balance;
    }
    function dispatch(pw, m) {
        if (pw !== password) {
            return (_x) => "Incorrect Password";
        }
        return m === "withdraw"
                ? withdraw
                : m === "deposit"
                    ? deposit
                    : error(m, "unknown request -- make_account");
    }
    return dispatch;
}


function make_joint(acc, acc_pass, additional_pass) {
    if (acc(acc_pass)(0) === "Incorrect Password") {
        return error("Incorrect password for acc");
    }
    function dispatch(pw, m) {
        if (pw !== additional_pass) {
            return (_x) => "Incorrect Password";
        }

        return acc(acc_pass, m);
    }
    return dispatch;
}