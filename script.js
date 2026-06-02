const expenseForm = document.getElementById("expenseForm");
const expenseDate = document.getElementById("expenseDate");
const expenseTitle = document.getElementById("expenseTitle");
const expenseAmount = document.getElementById("expenseAmount");
const expenseCategory = document.getElementById("expenseCategory");
const expenseNote = document.getElementById("expenseNote");
const expenseImage = document.getElementById("expenseImage");
const budgetInput = document.getElementById("budgetInput");
const saveBudgetButton = document.getElementById("saveBudgetButton");
const summarySpent = document.getElementById("summarySpent");
const summaryRemaining = document.getElementById("summaryRemaining");
const summaryCount = document.getElementById("summaryCount");
const budgetAmount = document.getElementById("budgetAmount");
const budgetSpent = document.getElementById("budgetSpent");
const budgetRemaining = document.getElementById("budgetRemaining");
const expenseTableBody = document.getElementById("expenseTableBody");
const detailModal = document.getElementById("detailModal");
const closeDetailModal = document.getElementById("closeDetailModal");
const detailDate = document.getElementById("detailDate");
const detailTitle = document.getElementById("detailTitle");
const detailCategory = document.getElementById("detailCategory");
const detailAmount = document.getElementById("detailAmount");
const detailNote = document.getElementById("detailNote");
const detailImage = document.getElementById("detailImage");
const detailImageContainer = document.getElementById("detailImageContainer");

const STORAGE_KEY = "practicalExpenseApp";

const defaultState = {
  budget: 0,
  expenses: [],
};

function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return { ...defaultState };
  try {
    return JSON.parse(saved);
  } catch (error) {
    console.warn("Không thể đọc dữ liệu cục bộ", error);
    return { ...defaultState };
  }
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function formatCurrency(value) {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0,
  }).format(value);
}

function formatDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "-";
  return date.toLocaleDateString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

function renderState(state) {
  const totalSpent = state.expenses.reduce((sum, item) => sum + Number(item.amount), 0);
  const remaining = Number(state.budget) - totalSpent;

  summarySpent.textContent = formatCurrency(totalSpent);
  summaryRemaining.textContent = formatCurrency(remaining >= 0 ? remaining : 0);
  summaryCount.textContent = state.expenses.length;
  budgetAmount.textContent = formatCurrency(state.budget);
  budgetSpent.textContent = formatCurrency(totalSpent);
  budgetRemaining.textContent = formatCurrency(remaining >= 0 ? remaining : 0);

  expenseTableBody.innerHTML = "";
  state.expenses
    .slice()
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .forEach((expense) => {
      const row = document.createElement("tr");
      row.dataset.id = expense.id;
      row.innerHTML = `
        <td>${formatDate(expense.date)}</td>
        <td>${expense.title}</td>
        <td>${expense.category}</td>
        <td>${formatCurrency(expense.amount)}</td>
      `;
      row.addEventListener("click", () => openDetail(expense));
      expenseTableBody.appendChild(row);
    });
}

function openDetail(expense) {
  detailDate.textContent = formatDate(expense.date);
  detailTitle.textContent = expense.title;
  detailCategory.textContent = expense.category;
  detailAmount.textContent = formatCurrency(expense.amount);
  detailNote.textContent = expense.note || "Không có";

  if (expense.image) {
    detailImage.src = expense.image;
    detailImage.hidden = false;
    detailImageContainer.style.display = "grid";
  } else {
    detailImage.hidden = true;
    detailImageContainer.style.display = "none";
  }

  detailModal.classList.remove("hidden");
}

function handleImageFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Không thể đọc ảnh"));
    reader.readAsDataURL(file);
  });
}

expenseForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const date = expenseDate.value || new Date().toISOString().slice(0, 10);
  const title = expenseTitle.value.trim();
  const amount = Number(expenseAmount.value);
  const category = expenseCategory.value;
  const note = expenseNote.value.trim();
  const file = expenseImage.files[0];

  if (!title || !amount || amount <= 0) {
    alert("Vui lòng nhập đầy đủ tên chi tiêu và số tiền hợp lệ.");
    return;
  }

  let imageData = null;
  if (file) {
    try {
      imageData = await handleImageFile(file);
    } catch (error) {
      console.warn(error);
    }
  }

  const state = loadState();
  state.expenses.push({
    id: Date.now().toString(),
    date,
    title,
    amount,
    category,
    note,
    image: imageData,
  });

  saveState(state);
  renderState(state);
  expenseForm.reset();
});

saveBudgetButton.addEventListener("click", () => {
  const value = Number(budgetInput.value);
  if (!value || value < 0) {
    alert("Nhập ngân sách hợp lệ.");
    return;
  }

  const state = loadState();
  state.budget = value;
  saveState(state);
  renderState(state);
  budgetInput.value = "";
});

closeDetailModal.addEventListener("click", () => {
  detailModal.classList.add("hidden");
});

window.addEventListener("DOMContentLoaded", () => {
  const state = loadState();
  renderState(state);
});
