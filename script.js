function calculateFactorial() {
    let num = parseInt(document.getElementById("number").value);
    let result = document.getElementById("result");

    if (isNaN(num) || num < 0) {
        result.innerHTML = "Please enter a non-negative number.";
        result.style.color = "red";
        return;
    }

    let factorial = 1;

    for (let i = 1; i <= num; i++) {
        factorial *= i;
    }

    result.innerHTML = `Factorial of ${num} = ${factorial}`;
    result.style.color = "green";
}