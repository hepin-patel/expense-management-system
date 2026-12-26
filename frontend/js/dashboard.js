requireLogin();

let budget = 0;
let expenses = [];

async function loadDashboard() {
    try {
        expenses = await api("/expenses");
        budget = (await api("/budget")).amount;
        renderSummary();
        renderCategories();
        renderRecent();
    } catch (err) {
        showAlert(err.message);
    }
}

function thisMonthExpenses() {
    const month = today().slice(0, 7);
    return expenses.filter(e => e.date.startsWith(month));
}

function totalOf(list) {
    return list.reduce((sum, e) => sum + Number(e.amount), 0);
}

function renderSummary() {
    const list = thisMonthExpenses();
    const spent = totalOf(list);
    const left = budget - spent;

    document.getElementById("totalSpent").textContent = formatMoney(spent);
    document.getElementById("budgetAmount").textContent = formatMoney(budget);
    document.getElementById("txnCount").textContent = list.length;

    const leftEl = document.getElementById("remaining");
    leftEl.textContent = formatMoney(left);
    leftEl.classList.toggle("text-danger", left < 0);

    const percent = budget > 0 ? Math.round((spent / budget) * 100) : 0;
    const bar = document.getElementById("budgetBar");
    bar.style.width = Math.min(percent, 100) + "%";
    bar.className = "progress-bar " + (percent >= 90 ? "bg-danger" : percent >= 70 ? "bg-warning" : "bg-success");
    document.getElementById("budgetText").textContent = `${percent}% of budget used`;
}

function renderCategories() {
    const list = thisMonthExpenses();
    const total = totalOf(list);
    const box = document.getElementById("categoryList");

    const rows = CATEGORIES
        .map(name => ({ name: name, amount: totalOf(list.filter(e => e.category === name)) }))
        .filter(c => c.amount > 0)
        .sort((a, b) => b.amount - a.amount);

    if (rows.length === 0) {
        box.innerHTML = '<p class="text-muted mb-0">No spending this month.</p>';
        return;
    }

    box.innerHTML = rows.map(c => `
        <div class="mb-3">
            <div class="d-flex justify-content-between small mb-1">
                <span>${c.name}</span>
                <span>${formatMoney(c.amount)}</span>
            </div>
            <div class="progress category-bar">
                <div class="progress-bar" style="width: ${(c.amount / total) * 100}%"></div>
            </div>
        </div>
    `).join("");
}

function renderRecent() {
    const recent = [...expenses].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);
    const body = document.getElementById("recentBody");

    if (recent.length === 0) {
        body.innerHTML = '<tr><td colspan="3" class="text-center text-muted">No expenses yet</td></tr>';
        return;
    }

    body.innerHTML = recent.map(e => `
        <tr>
            <td>
                ${escapeHtml(e.title)}
                <div class="small text-muted">${escapeHtml(e.category)}</div>
            </td>
            <td class="text-nowrap">${formatDate(e.date)}</td>
            <td class="text-end">${formatMoney(e.amount)}</td>
        </tr>
    `).join("");
}

document.getElementById("budgetForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const amount = Number(document.getElementById("budgetInput").value);
    try {
        await api("/budget", "PUT", { amount: amount });
        budget = amount;
        renderSummary();
        bootstrap.Modal.getInstance(document.getElementById("budgetModal")).hide();
        e.target.reset();
    } catch (err) {
        showAlert(err.message);
    }
});

loadDashboard();
