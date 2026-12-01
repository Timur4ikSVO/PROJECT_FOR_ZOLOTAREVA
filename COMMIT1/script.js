let operations = [];

const form = document.getElementById("operationForm");
const dateInput = document.getElementById("date");
const typeInput = document.getElementById("type");
const categoryInput = document.getElementById("category");
const amountInput = document.getElementById("amount");
const commentInput = document.getElementById("comment");

dateInput.value = new Date().toISOString().slice(0, 10);

function render() {
  let income = 0;
  let expense = 0;

  operations.forEach(op => {
    if (op.type === "income") {
      income += op.amount;
    } else {
      expense += op.amount;
    }
  });

  document.getElementById("balance").textContent = (income - expense) + " ₽";
  document.getElementById("totalIncome").textContent = income + " ₽";
  document.getElementById("totalExpense").textContent = expense + " ₽";
  document.getElementById("difference").textContent = (income - expense) + " ₽";

  const list = document.getElementById("operations");
  list.innerHTML = "";

  if (operations.length === 0) {
    list.innerHTML = "<p>Операций пока нет</p>";
  } else {
    operations.forEach((op, index) => {
      const div = document.createElement("div");
      div.className = "operation-item";
      const sign = op.type === "income" ? "+" : "-";
      div.innerHTML = `
        <div>
          <strong>${op.category}</strong> (${op.date}) ${op.comment ? "— " + op.comment : ""}
        </div>
        <div>
          <strong>${sign}${op.amount} ₽</strong>
          <button onclick="removeOperation(${index})">X</button>
        </div>
      `;
      list.appendChild(div);
    });
  }

  const summary = document.getElementById("categorySummary");
  if (operations.length === 0) {
    summary.innerHTML = "<p>Нет данных</p>";
  } else {
    const totals = {};
    operations.forEach(op => {
      totals[op.category] = (totals[op.category] || 0) + op.amount;
    });
    summary.innerHTML = Object.entries(totals)
      .map(([cat, sum]) => `<p>${cat}: <strong>${sum} ₽</strong></p>`)
      .join("");
  }
}

function removeOperation(index) {
  operations.splice(index, 1);
  render();
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const amount = Number(amountInput.value);
  if (amount <= 0) return;

  operations.push({
    date: dateInput.value,
    type: typeInput.value,
    category: categoryInput.value,
    amount: amount,
    comment: commentInput.value
  });

  amountInput.value = "";
  commentInput.value = "";
  render();
});

render();
