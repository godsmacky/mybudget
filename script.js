const frequencyMultipliers = {
  weekly: 52 / 12,
  fortnightly: 26 / 12,
  monthly: 1,
  quarterly: 1 / 3,
};

const storageKey = "mybudget-custom-expenses";

const incomeItems = [
  { id: "income-wife", name: "Wife salary", category: "Income", amount: 5723.62, frequency: "monthly" },
  { id: "income-me", name: "My salary", category: "Income", amount: 6674.6, frequency: "monthly" },
];

const defaultExpenseItems = [
  { id: "outlook", name: "Microsoft Premium Outlook", category: "Subscriptions", amount: 5.98, frequency: "monthly", enabled: true },
  { id: "icloud", name: "Apple iCloud", category: "Subscriptions", amount: 14.99, frequency: "monthly", enabled: true },
  { id: "prime", name: "Amazon Prime", category: "Subscriptions", amount: 9.99, frequency: "monthly", enabled: true },
  { id: "github", name: "GitHub", category: "Subscriptions", amount: 15, frequency: "monthly", enabled: true },
  { id: "pet-insurance", name: "Pet insurance", category: "Insurance", amount: 358.34, frequency: "monthly", enabled: true },
  { id: "xpeng-insurance", name: "Car insurance (XPeng)", category: "Insurance", amount: 230.75, frequency: "monthly", enabled: true },
  { id: "ford-insurance", name: "Car insurance (Ford)", category: "Insurance", amount: 103.29, frequency: "monthly", enabled: true },
  { id: "house-insurance", name: "House insurance", category: "Insurance", amount: 95, frequency: "monthly", enabled: true },
  { id: "internet", name: "Internet", category: "Utilities", amount: 80.76, frequency: "monthly", enabled: true },
  { id: "strata", name: "Strata", category: "Housing", amount: 288, frequency: "quarterly", enabled: true },
  { id: "phone", name: "Phone (Yosh)", category: "Utilities", amount: 75, frequency: "monthly", enabled: true },
  { id: "mortgage", name: "Mortgage", category: "Housing", amount: 5000, frequency: "monthly", enabled: true },
  { id: "childcare", name: "Childcare", category: "Family", amount: 250, frequency: "monthly", enabled: true },
  { id: "solar-loan", name: "Solar loan", category: "Debt", amount: 215.51, frequency: "fortnightly", enabled: true },
  { id: "spotify", name: "Spotify", category: "Subscriptions", amount: 4.3, frequency: "monthly", enabled: true },
  { id: "petrol", name: "Petrol", category: "Transport", amount: 40, frequency: "weekly", enabled: true },
  { id: "dog-food", name: "Dog food", category: "Food", amount: 70, frequency: "weekly", enabled: true },
  { id: "groceries", name: "Groceries", category: "Groceries", amount: 300, frequency: "weekly", enabled: true },
  { id: "cc-sandy", name: "CC Sandy", category: "Credit card", amount: 80, frequency: "monthly", enabled: true },
  { id: "cc-yosh", name: "CC Yosh", category: "Credit card", amount: 50, frequency: "monthly", enabled: true },
];

const expenseItems = [...defaultExpenseItems, ...loadSavedExpenses()];

const money = new Intl.NumberFormat("en-AU", {
  style: "currency",
  currency: "AUD",
});

const percent = new Intl.NumberFormat("en-AU", {
  style: "percent",
  minimumFractionDigits: 0,
  maximumFractionDigits: 1,
});

const incomeList = document.getElementById("income-list");
const expenseList = document.getElementById("expense-list");
const incomeTotal = document.getElementById("income-total");
const expenseTotal = document.getElementById("expense-total");
const netTotal = document.getElementById("net-total");
const savingsRate = document.getElementById("savings-rate");
const headlineSummary = document.getElementById("headline-summary");
const headlineSupport = document.getElementById("headline-support");
const categoryBreakdown = document.getElementById("category-breakdown");
const targetRate = document.getElementById("target-rate");
const targetRateValue = document.getElementById("target-rate-value");
const targetAmount = document.getElementById("target-amount");
const extraSaving = document.getElementById("extra-saving");
const afterTransfer = document.getElementById("after-transfer");
const insightsList = document.getElementById("insights-list");
const expenseForm = document.getElementById("expense-form");
const expenseFormStatus = document.getElementById("expense-form-status");
const newExpenseName = document.getElementById("new-expense-name");
const newExpenseCategory = document.getElementById("new-expense-category");
const newExpenseAmount = document.getElementById("new-expense-amount");
const newExpenseFrequency = document.getElementById("new-expense-frequency");

function monthlyEquivalent(amount, frequency) {
  return amount * frequencyMultipliers[frequency];
}

function renderIncomeItems() {
  incomeList.innerHTML = "";

  incomeItems.forEach((item) => {
    const row = document.createElement("div");
    row.className = "budget-item";
    row.innerHTML = `
      <div>
        <span class="item-title">${item.name}</span>
        <span class="item-meta">${item.category}</span>
      </div>
      <label>
        <span class="item-meta">Amount</span>
        <input class="input" data-type="income-amount" data-id="${item.id}" type="number" min="0" step="0.01" value="${item.amount}" />
      </label>
      <label>
        <span class="item-meta">Frequency</span>
        <select class="select" data-type="income-frequency" data-id="${item.id}">
          ${renderFrequencyOptions(item.frequency)}
        </select>
      </label>
      <div class="value-block">
        <span class="item-meta">Monthly equivalent</span>
        <strong>${money.format(monthlyEquivalent(item.amount, item.frequency))}</strong>
      </div>
    `;
    incomeList.appendChild(row);
  });
}

function renderExpenseItems() {
  expenseList.innerHTML = "";

  expenseItems.forEach((item) => {
    const row = document.createElement("div");
    row.className = "budget-item expense-item";
    row.innerHTML = `
      <div>
        <span class="item-title">${item.name}</span>
        <span class="item-meta">${item.category}</span>
      </div>
      <label class="toggle-wrap">
        <input data-type="expense-enabled" data-id="${item.id}" type="checkbox" ${item.enabled ? "checked" : ""} />
        <span class="toggle-label">Include</span>
      </label>
      <label>
        <span class="item-meta">Amount</span>
        <input class="input" data-type="expense-amount" data-id="${item.id}" type="number" min="0" step="0.01" value="${item.amount}" />
      </label>
      <label>
        <span class="item-meta">Frequency</span>
        <select class="select" data-type="expense-frequency" data-id="${item.id}">
          ${renderFrequencyOptions(item.frequency)}
        </select>
      </label>
      <div class="value-block">
        <span class="item-meta">Monthly equivalent</span>
        <strong>${money.format(item.enabled ? monthlyEquivalent(item.amount, item.frequency) : 0)}</strong>
      </div>
    `;
    expenseList.appendChild(row);
  });
}

function renderFrequencyOptions(selectedValue) {
  return Object.keys(frequencyMultipliers)
    .map((frequency) => `<option value="${frequency}" ${frequency === selectedValue ? "selected" : ""}>${titleCase(frequency)}</option>`)
    .join("");
}

function titleCase(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function collectTotals() {
  const totalIncome = incomeItems.reduce((sum, item) => sum + monthlyEquivalent(item.amount, item.frequency), 0);
  const totalExpenses = expenseItems.reduce(
    (sum, item) => sum + (item.enabled ? monthlyEquivalent(item.amount, item.frequency) : 0),
    0,
  );
  const balance = totalIncome - totalExpenses;
  return { totalIncome, totalExpenses, balance };
}

function renderSummary() {
  const { totalIncome, totalExpenses, balance } = collectTotals();
  const targetSavingsRate = Number(targetRate.value) / 100;
  const targetSavingsAmount = totalIncome * targetSavingsRate;
  const transferAmount = Number(extraSaving.value) || 0;
  const postTransfer = balance - transferAmount;
  const activeSavingsRate = totalIncome > 0 ? balance / totalIncome : 0;
  const largestExpense = [...expenseItems]
    .filter((item) => item.enabled)
    .sort((left, right) => monthlyEquivalent(right.amount, right.frequency) - monthlyEquivalent(left.amount, left.frequency))[0];

  incomeTotal.textContent = money.format(totalIncome);
  expenseTotal.textContent = money.format(totalExpenses);
  netTotal.textContent = money.format(balance);
  savingsRate.textContent = percent.format(Math.max(activeSavingsRate, 0));
  targetRateValue.textContent = percent.format(targetSavingsRate);
  targetAmount.textContent = money.format(targetSavingsAmount);
  afterTransfer.textContent = money.format(postTransfer);
  headlineSummary.textContent = `${money.format(balance)} left after expenses`;
  headlineSupport.textContent = largestExpense
    ? `${largestExpense.name} is currently your biggest recurring cost at ${money.format(monthlyEquivalent(largestExpense.amount, largestExpense.frequency))}/month.`
    : "Add expenses to see your biggest recurring cost.";

  renderBreakdown(totalExpenses);
  renderInsights({ totalIncome, totalExpenses, balance, targetSavingsAmount, postTransfer });
}

function renderBreakdown(totalExpenses) {
  const grouped = expenseItems.reduce((categories, item) => {
    if (!item.enabled) {
      return categories;
    }

    categories[item.category] = (categories[item.category] || 0) + monthlyEquivalent(item.amount, item.frequency);
    return categories;
  }, {});

  const rows = Object.entries(grouped).sort((left, right) => right[1] - left[1]);
  if (!rows.length) {
    categoryBreakdown.innerHTML = '<p class="item-meta">No active expenses selected.</p>';
    return;
  }

  categoryBreakdown.innerHTML = rows
    .map(([category, amount]) => {
      const share = totalExpenses > 0 ? (amount / totalExpenses) * 100 : 0;
      return `
        <div class="category-row">
          <div class="category-meta">
            <p>${category}</p>
            <strong>${money.format(amount)} · ${share.toFixed(1)}%</strong>
          </div>
          <div class="bar-track" aria-hidden="true">
            <div class="bar-fill" style="width: ${share}%"></div>
          </div>
        </div>
      `;
    })
    .join("");
}

function renderInsights({ totalIncome, totalExpenses, balance, targetSavingsAmount, postTransfer }) {
  const sortedExpenses = [...expenseItems]
    .filter((item) => item.enabled)
    .sort((left, right) => monthlyEquivalent(right.amount, right.frequency) - monthlyEquivalent(left.amount, left.frequency));
  const topThree = sortedExpenses.slice(0, 3);
  const subscriptionSpend = expenseItems
    .filter((item) => item.enabled && item.category === "Subscriptions")
    .reduce((sum, item) => sum + monthlyEquivalent(item.amount, item.frequency), 0);
  const gapToTarget = targetSavingsAmount - balance;
  const committedRate = totalIncome > 0 ? totalExpenses / totalIncome : 0;

  const insights = [
    `${percent.format(committedRate)} of income is currently committed to recurring expenses.`,
    topThree.length ? `Your top costs are ${topThree.map((item) => item.name).join(", ")}.` : "Add expenses to unlock spending insights.",
    `Subscriptions add up to ${money.format(subscriptionSpend)} per month.`,
    gapToTarget > 0
      ? `You are ${money.format(gapToTarget)} below your target savings amount, so trimming a few active costs would help.`
      : `You are beating your target by ${money.format(Math.abs(gapToTarget))} before any extra transfer.`,
    postTransfer < 0
      ? `The extra transfer would overdraw the monthly budget by ${money.format(Math.abs(postTransfer))}.`
      : `After the extra transfer, you would still keep ${money.format(postTransfer)} available.`,
  ];

  insightsList.innerHTML = insights.map((item) => `<li>${item}</li>`).join("");
}

function attachEvents() {
  document.body.addEventListener("input", (event) => {
    const { type, id } = event.target.dataset;
    if (!type || !id) {
      if (event.target === targetRate || event.target === extraSaving) {
        renderSummary();
      }
      return;
    }

    updateItems(type, id, event.target);
  });

  document.body.addEventListener("change", (event) => {
    const { type, id } = event.target.dataset;
    if (!type || !id) {
      return;
    }

    updateItems(type, id, event.target);
  });

  expenseForm.addEventListener("submit", (event) => {
    event.preventDefault();
    addExpense();
  });
}

function updateItems(type, id, target) {
  const collection = type.startsWith("income") ? incomeItems : expenseItems;
  const entry = collection.find((item) => item.id === id);
  if (!entry) {
    return;
  }

  if (type.endsWith("amount")) {
    entry.amount = Math.max(Number(target.value) || 0, 0);
  }

  if (type.endsWith("frequency")) {
    entry.frequency = target.value;
  }

  if (type.endsWith("enabled")) {
    entry.enabled = target.checked;
  }

  saveCustomExpenses();
  render();
}

function addExpense() {
  const name = newExpenseName.value.trim();
  const category = newExpenseCategory.value.trim();
  const amount = Math.max(Number(newExpenseAmount.value) || 0, 0);
  const frequency = newExpenseFrequency.value;

  if (!name || !category || amount <= 0) {
    expenseFormStatus.textContent = "Please enter a name, category, and amount greater than zero.";
    return;
  }

  expenseItems.push({
    id: createExpenseId(name),
    name,
    category,
    amount,
    frequency,
    enabled: true,
    custom: true,
  });

  saveCustomExpenses();
  expenseForm.reset();
  newExpenseFrequency.value = "monthly";
  expenseFormStatus.textContent = `${name} was saved.`;
  render();
}

function createExpenseId(name) {
  return `custom-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now()}`;
}

function loadSavedExpenses() {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) {
      return [];
    }

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter(isValidExpense).map((item) => ({ ...item, custom: true }));
  } catch (error) {
    return [];
  }
}

function saveCustomExpenses() {
  const customExpenses = expenseItems.filter((item) => item.custom);
  localStorage.setItem(storageKey, JSON.stringify(customExpenses));
}

function isValidExpense(item) {
  return item
    && typeof item.id === "string"
    && typeof item.name === "string"
    && typeof item.category === "string"
    && typeof item.amount === "number"
    && typeof item.frequency === "string"
    && Object.prototype.hasOwnProperty.call(frequencyMultipliers, item.frequency)
    && typeof item.enabled === "boolean";
}

function render() {
  renderIncomeItems();
  renderExpenseItems();
  renderSummary();
}

attachEvents();
render();
