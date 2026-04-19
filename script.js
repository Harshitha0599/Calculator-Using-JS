
    // function calculator(a,b,operator){
    //     switch (operator) {
    //         case "+":
    //             console.log("addition of "+a+" and "+b +" is "+(a+b));
    //             //return a+b;
    //             break;
    //         case "-":
    //             console.log("subtraction of "+a+" and "+b +" is "+(a-b));
    //             //return a-b;
    //             break;      
    //         case "*":
    //             console.log("multiplication of "+a+" and "+b +" is "+(a*b));
    //             //return a*b;
    //             break;

    //         case "/":
    //             console.log("division of "+a+" and "+b +" is "+(a/b));
    //             //return a/b;
    //             break;
    //         default:
    //             return "invalid operator";
    //             break;  
    //     }   
    // }
    // calculator(25,15,"+");
    // //console.log( calculator(25,15,"-"));

const calculator = (operator) => {
    event.preventDefault();
    const n1 = document.getElementById("num1").value;
    const n2 = document.getElementById("num2").value;
    let res;
    switch (operator) {
        case "+" : 
            //console.log(`Addition of ${n1} and ${n2} is ${parseInt(n1) + parseInt(n2)}`);
            res = parseInt(n1) + parseInt(n2);
            document.getElementById("display").innerHTML = `The Addition is: ${n1} and ${n2} is ${res}`;
            document.getElementById("display").style.color = "whitesmoke";
            break;
        case "-" :
            //console.log(`Subtraction of ${n1} and ${n2} is ${parseInt(n1) - parseInt(n2)}`);
            res = parseInt(n1) - parseInt(n2);
            document.getElementById("display").innerHTML = `The Subtraction is: ${n1} and ${n2} is ${res}`;
            document.getElementById("display").style.color = "whitesmoke";
            break;  
        case "*" :
            //console.log(`Multiplication of ${n1} and ${n2} is ${parseInt(n1) * parseInt(n2)}`);
            res = parseInt(n1) * parseInt(n2);
            document.getElementById("display").innerHTML = `The Multiplication is: ${n1} and ${n2} is ${res}`;
            document.getElementById("display").style.color = "whitesmoke";
            break;
        case "/" :
            //console.log(`Division of ${n1} and ${n2} is ${parseInt(n1) / parseInt(n2)}`);
            res = parseInt(n1) / parseInt(n2);
            document.getElementById("display").innerHTML = `The Division is: ${n1} and ${n2} is ${res}`;
            document.getElementById("display").style.color = "whitesmoke";
            break;
        default:
            //console.log("Invalid operator");
            document.getElementById("display").innerHTML = `Invalid operator`;
            break;  
    }
}
//document.getElementById("display").innerHTML = `The result is: ${res}`;