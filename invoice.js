function calculateTotals() {
    let amounts = document.querySelectorAll(".item-amount");
    let subtotal = 0;

    amounts.forEach(item => {
        subtotal += Number(item.value);
    });

    let taxRate = Number(document.getElementById("taxRate").value);
    let otherCosts = Number(document.getElementById("otherCosts").value);

    let taxAmount = subtotal * (taxRate / 100);
    let total = subtotal + taxAmount + otherCosts;

    document.getElementById("subtotal").innerText = "$" + subtotal.toFixed(2);
    document.getElementById("taxAmount").innerText = "$" + taxAmount.toFixed(2);
    document.getElementById("totalAmount").innerText = "$" + total.toFixed(2);
}


document.querySelectorAll("input").forEach(input => {
    input.addEventListener("input", calculateTotals);
});

calculateTotals();

calculateTotals();
