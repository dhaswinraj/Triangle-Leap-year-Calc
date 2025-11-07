let n1 = Number(prompt("Enter an number 1:"));
let n2 = Number(prompt("Enter an number 2:"));
let op = prompt("Enter the operator");
let num=0;
if(!isNaN(n1) || !isNaN(n2)){
    switch (op) {
        case "+":
            num = n1 + n2;
            alert("Result: " + num);
            break;
        case "-":
            num = n1 - n2;
            alert("Result: " + num);
            break;
        case "*":
            num = n1 * n2;
            alert("Result: " + num);
            break;
        case "/":
            num = n1 / n2;
            alert("Result: " + num);
            break;
        case "%":
            num = n1 % n2;
            alert("Result: " + num);
        default:
            alert("Invalid operators");
    }
}
else{
     alert("Invalid number");
}