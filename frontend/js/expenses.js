requireLogin();

let expenses = [];

const form = document.getElementById("expenseForm");
const modal = new bootstrap.Modal(document.getElementById("expenseModal"));
const searchInput = document.getElementById("search");
const categoryFilter = document.getElementById("categoryFilter");
const monthFilter = document.getElementById("monthFilter");

function fillCategories() {
    CATEGORIES.forEach(name => {
        categoryFilter.add(new Option(name, name));
        document.getElementById("category").add(new Option(name, name));
    });
}

async function loadExpenses() {
    try {
        expenses = await api("/expenses");
        renderTable();
    } catch (err) {
        showAlert(err.message);
    }
}

function getFiltered() {
    const text = searchInput.value.trim().toLowerCase();
    const category = categoryFilter.value;
    const month = monthFilter.value;

    return expenses
        .filter(e => e.title.toLowerCase().includes(text))
        .filter(e => !category || e.category === category)
        .filter(e => !month || e.date.startsWith(month))
        .sort((a, b) => b.date.localeCompare(a.date));
}

function renderTable() {
    const list = getFiltered();
    const body = document.getElementById("expenseBody");
    const total = list.reduce((sum, e) => sum + Number(e.amount), 0);
    document.getElementById("filteredTotal").textContent = formatMoney(total);

    if (list.length === 0) {
        body.innerHTML = '<tr><td colspan="5" class="text-center text-muted py-4">No expenses found</td></tr>';
        return;
    }

    body.innerHTML = list.map(e => `
        <tr>
            <td class="text-nowrap">${formatDate(e.date)}</td>
            <td>
                ${escapeHtml(e.title)}
                <div class="small text-muted">${escapeHtml(e.note || "")}</div>
            </td>
            <td><span class="badge text-bg-light border">${escapeHtml(e.category)}</span></td>
            <td class="text-end">${formatMoney(e.amount)}</td>
            <td class="text-end text-nowrap">
                <button class="btn btn-sm btn-outline-secondary" data-action="edit" data-id="${e.id}">Edit</button>
                <button class="btn btn-sm btn-outline-danger" data-action="delete" data-id="${e.id}">Delete</button>
            </td>
        </tr>
    `).join("");
}

function openForm(expense) {
    form.reset();
    document.getElementById("modalTitle").textContent = expense ? "Edit expense" : "Add expense";
    document.getElementById("expenseId").value = expense ? expense.id : "";
    document.getElementById("date").value = expense ? expense.date : today();

    if (expense) {
        document.getElementById("title").value = expense.title;
        document.getElementById("amount").value = expense.amount;
        document.getElementById("category").value = expense.category;
        document.getElementById("note").value = expense.note || "";
    }
    modal.show();
}

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const id = document.getElementById("expenseId").value;
    const data = {
        title: document.getElementById("title").value.trim(),
        amount: Number(document.getElementById("amount").value),
        category: document.getElementById("category").value,
        date: document.getElementById("date").value,
        note: document.getElementById("note").value.trim()
    };

    if (!data.title) {
        document.getElementById("title").value = "";
        form.reportValidity();
        return;
    }

    try {
        if (id) {
            await api(`/expenses/${id}`, "PUT", data);
        } else {
            await api("/expenses", "POST", data);
        }
        modal.hide();
        loadExpenses();
    } catch (err) {
        modal.hide();
        showAlert(err.message);
    }
});

// one listener for all edit/delete buttons
document.getElementById("expenseBody").addEventListener("click", async (e) => {
    const button = e.target.closest("button[data-action]");
    if (!button) return;

    const id = Number(button.dataset.id);
    if (button.dataset.action === "edit") {
        openForm(expenses.find(x => x.id === id));
    } else if (confirm("Delete this expense?")) {
        try {
            await api(`/expenses/${id}`, "DELETE");
            loadExpenses();
        } catch (err) {
            showAlert(err.message);
        }
    }
});

document.getElementById("addBtn").addEventListener("click", () => openForm());
searchInput.addEventListener("input", renderTable);
categoryFilter.addEventListener("change", renderTable);
monthFilter.addEventListener("change", renderTable);

fillCategories();
loadExpenses();
