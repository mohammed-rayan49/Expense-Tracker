let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

const expenseName = document.getElementById("expenseName");
const expenseAmount = document.getElementById("expenseAmount");
const addBtn = document.getElementById("addBtn");
const expenseList = document.getElementById("expenseList");
const total = document.getElementById("total");

function displayExpenses() {
  expenseList.innerHTML = "";
  if (expenses.length === 0) {
    expenseList.innerHTML = "<li>No expenses added yet.</li>";
    total.textContent = "₹0";
    return;
  }

  let sum = 0;

  expenses.forEach((expense, index) => {
    sum += expense.amount;

    const li = document.createElement("li");

    const details = document.createElement("span");
    details.textContent = `${expense.name} - ₹${expense.amount}`;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";

    deleteBtn.addEventListener("click", () => {
      expenses.splice(index, 1);
      saveExpenses();
    });

    li.appendChild(details);
    li.appendChild(deleteBtn);

    expenseList.appendChild(li);
  });

  total.textContent = "₹" + sum;
}

function saveExpenses() {
  localStorage.setItem("expenses", JSON.stringify(expenses));
  displayExpenses();
}

addBtn.addEventListener("click", () => {
  const name = expenseName.value.trim();
  const amount = Number(expenseAmount.value);

  if (name === "" || !Number.isFinite(amount) || amount <= 0) {
    alert("Please enter a valid name and amount!");
    return;
  }

  expenses.push({
    name: name,
    amount: amount,
  });

  saveExpenses();

  expenseName.value = "";
  expenseAmount.value = "";
});

displayExpenses();
