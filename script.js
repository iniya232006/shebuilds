function createExpenseFields() {

    let count = Number(
        document.getElementById("expenseCount").value
    );

    let expenseFields =
        document.getElementById("expenseFields");

    expenseFields.innerHTML = "";

    if (count <= 0 || !Number.isInteger(count)) {

        alert("Please enter a valid number of expenses.");

        return;
    }


    for (let i = 1; i <= count; i++) {

        expenseFields.innerHTML += `

            <div class="expense">

                <h3>Expense ${i}</h3>

                <label>Expense Category</label>

                <select class="category">

                    <option value="">Select Category</option>

                    <option value="Food">Food</option>
                    <option value="Shopping">Shopping</option>
                    <option value="Groceries">Groceries</option>
                    <option value="Travel">Travel</option>
                    <option value="Education">Education</option>
                    <option value="Entertainment">Entertainment</option>
                    <option value="Bills">Bills</option>
                    <option value="Healthcare">Healthcare</option>
                    <option value="Other">Other</option>

                </select>


                <label>Expense Amount</label>

                <input
                    type="number"
                    class="amount"
                    placeholder="Enter expense amount"
                    min="0"
                >

            </div>

        `;
    }


    document.getElementById(
        "calculateBtn"
    ).style.display = "block";


    document.getElementById(
        "result"
    ).innerHTML = "";
}



function calculateExpenses() {

    let income = Number(
        document.getElementById("income").value
    );

    let categories =
        document.querySelectorAll(".category");

    let amounts =
        document.querySelectorAll(".amount");


    if (income <= 0) {

        alert("Please enter a valid income.");

        return;
    }


    let totalExpense = 0;

    let expenseDetails = "";


    for (let i = 0; i < amounts.length; i++) {

        let category = categories[i].value;

        let amount = Number(amounts[i].value);


        if (category === "" || amounts[i].value === "") {

            alert(
                "Please fill all expense categories and amounts."
            );

            return;
        }


        if (amount < 0) {

            alert(
                "Expense amount cannot be negative."
            );

            return;
        }


        totalExpense = totalExpense + amount;


        expenseDetails += `

            <li>
                <strong>${category}</strong>
                : ₹${amount}
            </li>

        `;
    }


    let savings = income - totalExpense;

    let message = "";


    if (savings > 0) {

        message =
            "Great! You have savings.";

    }

    else if (savings === 0) {

        message =
            "You have no savings.";

    }

    else {

        message =
            "Warning! You spent more than your income.";

    }


    document.getElementById("result").innerHTML = `

        <div class="summary">

            <h2>📊 Summary Report</h2>

            <p>
                <strong>Total Income:</strong>
                ₹${income}
            </p>

            <p>
                <strong>Total Expenses:</strong>
                ₹${totalExpense}
            </p>

            <p>
                <strong>Savings:</strong>
                ₹${savings}
            </p>


            <div class="expense-list">

                <h3>Expense Breakdown</h3>

                <ul>

                    ${expenseDetails}

                </ul>

            </div>


            <div class="status">

                ${message}

            </div>

        </div>

    `;
}


Index.html

<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Personal Expense Calculator</title>

    <link rel="stylesheet" href="style.css">
</head>

<body>

    <div class="container">

        <h1>💰 Personal Expense Calculator</h1>
        <p class="subtitle">
            Track your expenses and calculate your savings easily.
        </p>

        <div class="section">
            <h2>Income Details</h2>

            <label for="income">Enter Your Monthly Income</label>
            <input type="number" id="income" placeholder="Enter income">
        </div>


        <div class="section">

            <h2>Expense Details</h2>

            <label for="expenseCount">Number of Expenses</label>

            <input type="number" id="expenseCount"
                placeholder="Enter number of expenses">

            <button onclick="createExpenseFields()">
                Add Expenses
            </button>

        </div>

        <div id="expenseFields"></div>

        <button id="calculateBtn"
            onclick="calculateExpenses()"
            style="display: none;">

            Calculate Summary

        </button>

        <div id="result"></div>

    </div>

    <script src="script.js"></script>

</body>

</html>
