function calculate() {
    let a = Number(document.getElementById("a").value);
    let b = Number(document.getElementById("b").value);

    let sum = a ^ b;
    let carry = a & b;

    document.getElementById("sum").textContent = sum;
    document.getElementById("carry").textContent = carry;

    // Remove the previous highlight
    let rows = document.querySelectorAll("tbody tr");

    rows.forEach(function(row) {
        row.classList.remove("selected");
    });

    // Highlight the row matching the selected inputs
    let rowId = "row" + a + b;
    document.getElementById(rowId).classList.add("selected");
}