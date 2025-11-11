penny = 0.01
nickel = 0.05
dime = 0.10
quarter = 0.25


function checkTotal() {
    // Read values from inputs
    let number_of_pennies = Number(document.getElementById("pennyInput").value)
    let number_of_nickels = Number(document.getElementById("nickelInput").value)
    let number_of_dimes = Number(document.getElementById("dimeInput").value)
    let number_of_quarters = Number(document.getElementById("quarterInput").value)

    // Calculate total
    let total = (number_of_pennies * penny) + (number_of_nickels * nickel) +
                (number_of_dimes * dime) + (number_of_quarters * quarter)

    // Round total to 2 decimal places
    total = Math.round(total * 100)/100

    // get result <p>
    let resultEl = document.getElementById("result")

    // Compare and set message
    if (total === 1) {
        resultEl.textContent = `🎉 Congratulations! You hit exactly $1.00 — You WIN! Total = $${total.toFixed(2)}`
    } else if (total > 1) {
        let difference = (total - 1).toFixed(2)
        resultEl.textContent = `You went over by $${difference}. Total = $${total.toFixed(2)}`
    } else {
        let difference = (1 - total).toFixed(2)
        resultEl.textContent = `You are short by $${difference}. Total = $${total.toFixed(2)}`
    }
}

// THE END FOR NOW!