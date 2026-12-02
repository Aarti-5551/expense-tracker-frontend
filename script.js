// Grab the elements from our HTML
const expenseForm = document.getElementById('expense-form');
const expenseList = document.getElementById('expense-list');
const totalExpenseDisplay = document.getElementById('total-expense');

// Keep track of the total amount
let totalExpense = 0;

// === NEW FEATURE: Load existing data from MySQL when the page opens ===
function loadExpenses() {
    fetch('http://localhost:8080/api/get')
        .then(response => response.json()) // Read the JSON from our Java server
        .then(data => {
            // Loop through every expense saved in the database
            data.forEach(expense => {
                totalExpense += expense.amount; // Add to our running total
                
                // Create a row for the table
                const newRow = document.createElement('tr');
                newRow.innerHTML = `
                    <td>${expense.date}</td>
                    <td>${expense.description}</td>
                    <td>${expense.category}</td>
                    <td>₹${expense.amount.toFixed(2)}</td>
                `;
                expenseList.appendChild(newRow);
            });
            // Update the total display on the screen
            totalExpenseDisplay.textContent = `Total: ₹${totalExpense.toFixed(2)}`;
        })
        .catch(error => console.error("Error loading expenses from database:", error));
}

// Call the function immediately so the data loads the second you open the page
loadExpenses();

// === Your existing code to save a NEW expense ===
expenseForm.addEventListener('submit', function(event) {
    event.preventDefault(); 

    const description = document.getElementById('description').value;
    const amount = parseFloat(document.getElementById('amount').value);
    const category = document.getElementById('category').value;
    const date = document.getElementById('date').value;

    const expenseData = `${date}|${description}|${category}|${amount}`;

    fetch('http://localhost:8080/api/add', {
        method: 'POST',
        body: expenseData
    })
    .then(response => response.text())
    .then(data => {
        console.log("Server response:", data);
        
        totalExpense += amount;
        totalExpenseDisplay.textContent = `Total: ₹${totalExpense.toFixed(2)}`;

        const newRow = document.createElement('tr');
        newRow.innerHTML = `
            <td>${date}</td>
            <td>${description}</td>
            <td>${category}</td>
            <td>₹${amount.toFixed(2)}</td>
        `;
        expenseList.appendChild(newRow);
        expenseForm.reset();
    })
    .catch(error => {
        console.error("Error saving to database:", error);
        alert("Failed to connect to the backend. Is the Java server running?");
    });
});