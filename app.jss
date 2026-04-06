let transactions = JSON.parse(localStorage.getItem("tx")) || [];

function save() {
  localStorage.setItem("tx", JSON.stringify(transactions));
}

function render() {
  const container = document.getElementById("transactions");
  container.innerHTML = transactions.map(t => `
    <div class="tx">
      <span>${t.name}</span>
      <span>${t.amount > 0 ? "+" : ""}£${t.amount}</span>
    </div>
  `).join("");
}

function addTransaction() {
  const name = document.getElementById("name").value;
  const amount = parseFloat(document.getElementById("amount").value);

  if (!name || isNaN(amount)) return;

  transactions.unshift({ name, amount });
  save();
  render();

  document.getElementById("name").value = "";
  document.getElementById("amount").value = "";
}

function analyze() {
  if (transactions.length === 0) {
    document.getElementById("insight").innerText = "No transactions yet.";
    return;
  }

  const total = transactions.reduce((a, t) => a + t.amount, 0);
  const expenses = transactions.filter(t => t.amount < 0);

  let message = `Your balance is £${total.toFixed(2)}. `;

  if (expenses.length > 0) {
    const biggest = expenses.reduce((min, t) => t.amount < min.amount ? t : min);
    message += `You spend the most on ${biggest.name}.`;
  }

  document.getElementById("insight").innerText = message;
}

render();
