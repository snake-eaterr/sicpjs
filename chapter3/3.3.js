function make_account(balance, password) {
    let times_wrong = 0;
    function withdraw(amount) {
        if (balance >= amount) {
            balance = balance - amount;
            return balance;
        } else {
            return "Insufficient funds";
        }
    }
    function call_de_police() {

    }
    function deposit(amount) {
        balance = balance + amount;
        return balance;
    }
    function dispatch(pw, m) {
        if (pw !== password) {
            times_wrong = times_wrong + 1;
            if (times_wrong > 7) {
                return call_de_police()
            }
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