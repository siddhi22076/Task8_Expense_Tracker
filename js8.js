
const expenseForm = document.getElementById("expenseForm");
const expenseList = document.getElementById("expenseList");
const totalAmount = document.getElementById("totalAmount");
const emptyMessage = document.getElementById("emptyMessage");

// Load expenses from localStorage
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

// Set today's date automatically
document.getElementById("date").value =
    new Date().toISOString().split("T")[0];

// Save expenses
function saveExpenses() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

// Format amount as Indian currency
function formatCurrency(amount) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR"
    }).format(amount);
}

// Add new expense
expenseForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const title = document.getElementById("title").value.trim();
    const amount = Number(document.getElementById("amount").value);
    const category = document.getElementById("category").value;
    const date = document.getElementById("date").value;

    if (!title || !category || !date ||
        !Number.isFinite(amount) || amount <= 0) {
        alert("Please enter valid expense details!");
        return;
    }

    const expense = {
        id: crypto.randomUUID(),
        title: title,
        amount: amount,
        category: category,
        date: date
    };

    expenses.push(expense);

    saveExpenses();
    displayExpenses();

    expenseForm.reset();

    document.getElementById("date").value =
        new Date().toISOString().split("T")[0];
});

// Display all expenses
function displayExpenses() {

    expenseList.innerHTML = "";

    if (expenses.length === 0) {
        emptyMessage.style.display = "block";
    } else {
        emptyMessage.style.display = "none";
    }

    expenses.forEach(function(expense) {

        const row = document.createElement("tr");

        const values = [
            expense.title,
            expense.category,
            expense.date,
            formatCurrency(expense.amount)
        ];

        values.forEach(function(value) {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {
            deleteExpense(expense.id);
        });

        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        expenseList.appendChild(row);
    });

    calculateTotal();
}

// Calculate total expenses
function calculateTotal() {

    const total = expenses.reduce(function(sum, expense) {
        return sum + expense.amount;
    }, 0);

    totalAmount.textContent = formatCurrency(total);
}

// Delete expense
function deleteExpense(id) {

    if (confirm("Are you sure you want to delete this expense?")) {

        expenses = expenses.filter(function(expense) {
            return expense.id !== id;
        });

        saveExpenses();
        displayExpenses();
    }
}

// Initial display
displayExpenses();
