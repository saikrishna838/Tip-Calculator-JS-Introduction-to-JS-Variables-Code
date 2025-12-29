let billAmount = document.getElementById("billAmount");
let percentageTip = document.getElementById("percentageTip");
let tipAmount = document.getElementById("tipAmount");
let totalAmount = document.getElementById("totalAmount");
let calculateButton = document.getElementById("calculateButton");
let errorMessage = document.getElementById("errorMessage");


function calculateButtonn() {
    let billAmountNumber = parseInt(billAmount.value);
    let percentageTipNumber = parseInt(percentageTip.value);
    if (isNaN(billAmountNumber) || isNaN(percentageTipNumber) || billAmountNumber <= 0 || percentageTipNumber < 0) {
        errorMessage.textContent = "Please Enter a Valid Input";
        return;
    } else {
        errorMessage.textContent = "";
    }
    let calculatedTip = (percentageTipNumber / 100) * billAmountNumber;
    let totalBill = billAmountNumber + calculatedTip;
    tipAmount.value = calculatedTip.toFixed(2);
    totalAmount.value = totalBill.toFixed(2);
}