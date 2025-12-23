// Get references to DOM elements
const expenseForm = document.getElementById('expense-form');
const expenseName = document.getElementById('expense-name');
const expenseAmount = document.getElementById('expense-amount');
const expenseTable = document.getElementById('expense-table').getElementsByTagName('tbody')[0];
const totalAmount = document.getElementById('total-amount');

// Load saved expenses from localStorage
let expenses = JSON.parse(localStorage.getItem('expenses')) || [];

// Function to render expenses in the table
function renderExpenses() {
    expenseTable.innerHTML = '';
    let total = 0;

    expenses.forEach((expense, index) => {
        const row = expenseTable.insertRow();
        row.innerHTML = `
            <td>${expense.name}</td>
            <td>$${expense.amount}</td>
            <td><button onclick="deleteExpense(${index})">Delete</button></td>
        `;
        total += parseFloat(expense.amount);
    });

    totalAmount.textContent = total.toFixed(2);
}

// Function to delete an expense
function deleteExpense(index) {
    expenses.splice(index, 1);
    localStorage.setItem('expenses', JSON.stringify(expenses));
    renderExpenses();
}

// Handle form submission
expenseForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = expenseName.value.trim();
    const amount = parseFloat(expenseAmount.value.trim());

    if (name && !isNaN(amount)) {
        // Add the expense to the list
        expenses.push({ name, amount });
        localStorage.setItem('expenses', JSON.stringify(expenses));

        // Clear the form and re-render the expenses
        expenseName.value = '';
        expenseAmount.value = '';
        renderExpenses();
    }
});

// Initial render
renderExpenses();
