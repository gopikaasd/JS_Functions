//-----Syntax----
// function functionName()
// {
//     body of the function;
// }

// function greet()
// {
//     console.log("Hello,Welcome to the world of function!!");
// }
// greet();

// //Params and Arguments
// function greet(name) //Params
// {
//     console.log("Hello,Welcome to the world of function:",name);
// }
// greet("Gopika"); //Arguments

//Add numbers
// function add(num1, num2) {
//     console.log("Sum is:", num1 + num2);
// }
// add(15, 8);

// function add(num1, num2) {
//     let ans = num1 + num2;
//     console.log("Sum is:", ans);
// }
// add(16, 3);

// function subtraction(num1=0,num2=0) //params
// {

//     let ans=num1 - num2;
//     console.log(num1);
//     console.log(num2);
//     console.log("Answer is:",ans);
// }
// subtraction(50); //arguments

// function multiplication(num1 = 0, num2 = 0)//Deafult parameter
// {
//     let ans = num1 * num2;
//     return ans;
// }

// let a = multiplication(1, 2);
// console.log("Multiplicated value is :", a);


// function createGstBill(amount, taxRate) {

//     let amountAfterTax = amount + amount * taxRate;
//     return amountAfterTax;
// }

// let total = createGstBill(1000, 0.18);
// console.log("GST Bill Value is:", total);

//Functional scope
// function sample() {

//     let x = 10;
//     console.log("Hello", x); // variable X is scope
// }
// sample();
// console.log("Hello", x);//variable x is out of scope

//Arromatic /Arrow Function(ES6/ES2015)
//Syntax
// let functionName=(param1,param2,param3,.......paramN) => 
// {
//     body of the function
// }

let add = (a, b) => {
    console.log(a + b);
}

add(25, 14);

// console.log("Gopika" + 5);
// o / p is gopika 10 -- > string ayittanu print aavunnathu.Becoz avide nadakkunnatghu concatination anu