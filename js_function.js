//Calculation of Simple Interest 

function getSimpleInterest(principleAmount, interestRate, timePeriod) {
    let interestAmount = principleAmount * interestRate * timePeriod /100;
    return interestAmount;
}

let interestAmountValue=getSimpleInterest(1750,2.5,3);
console.log("The Simple Interest Value is :",interestAmountValue);