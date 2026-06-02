const profileForm = document.getElementById("profileForm");
const profileButton = document.getElementById("profileButton");
const profileModal = document.getElementById("profileModal");
const closeProfileModal = document.getElementById("closeProfileModal");
const profileAvatar = document.getElementById("profileAvatar");
const avatarPreview = document.getElementById("avatarPreview");
const avatarPreviewImage = document.getElementById("avatarPreviewImage");
const avatarPreviewText = document.getElementById("avatarPreviewText");
const avatarImage = document.getElementById("avatarImage");
const profileSummaryText = document.getElementById("profileSummaryText");
const profileName = document.getElementById("profileName");
const profileEmail = document.getElementById("profileEmail");
const profileBudget = document.getElementById("profileBudget");
const totalSpentEl = document.getElementById("totalSpent");
const remainingBalanceEl = document.getElementById("remainingBalance");
const expenseCountEl = document.getElementById("expenseCount");
const expenseTableBody = document.getElementById("expenseTableBody");
const photoForm = document.getElementById("photoForm");
const manualForm = document.getElementById("manualForm");
const showPhotoMode = document.getElementById("showPhotoMode");
const showManualMode = document.getElementById("showManualMode");
const photoMode = document.getElementById("photoMode");
const manualMode = document.getElementById("manualMode");
const photoFile = document.getElementById("photoFile");
const cameraButton = document.getElementById("cameraButton");
const photoPreview = document.getElementById("photoPreview");
const photoPreviewContainer = document.getElementById("photoPreviewContainer");
const photoAmount = document.getElementById("photoAmount");
const photoNote = document.getElementById("photoNote");
const manualTitle = document.getElementById("manualTitle");
const manualAmount = document.getElementById("manualAmount");
const manualCategory = document.getElementById("manualCategory");
const manualDate = document.getElementById("manualDate");

const STORAGE_KEY = "financeManagerAppData";
const defaultState = {
  profile: {
    name: "",
    email: "",
    budget: 0,
    avatar: null,
  },
  expenses: [],
};

function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return defaultState;
  try {
    return JSON.parse(saved);
  } catch (error) {
    console.warn("Không thể đọc dữ liệu cục bộ.", error);
    return defaultState;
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

function formatDate(dateString) {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return "-";
  return date.toLocaleDateString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

function renderState(state) {
  profileName.value = state.profile.name;
  profileEmail.value = state.profile.email;
  profileBudget.value = state.profile.budget || "";

  if (state.profile.avatar) {
    avatarPreviewImage.src = state.profile.avatar;
    avatarPreviewImage.hidden = false;
    avatarPreviewText.hidden = true;
    avatarImage.innerHTML = `<img src="${state.profile.avatar}" alt="Avatar" />`;
  } else {
    avatarPreviewImage.hidden = true;
    avatarPreviewText.hidden = false;
    avatarImage.textContent = state.profile.name
      ? state.profile.name.charAt(0).toUpperCase()
      : "P";
  }

  profileSummaryText.textContent = state.profile.name
    ? state.profile.name
    : "Chỉnh hồ sơ";

  const totalSpent = state.expenses.reduce(
    (sum, expense) => sum + Number(expense.amount),
    0,
  );
  const budget = Number(state.profile.budget) || 0;
  const remaining = budget - totalSpent;

  totalSpentEl.textContent = formatCurrency(totalSpent);
  remainingBalanceEl.textContent = formatCurrency(
    remaining >= 0 ? remaining : 0,
  );
  expenseCountEl.textContent = state.expenses.length;
  expenseTableBody.innerHTML = "";

  state.expenses
    .slice()
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .forEach((expense) => {
      const row = document.createElement("tr");

      row.innerHTML = `
        <td>${formatDate(expense.date)}</td>
        <td>${expense.title || expense.note || "Chi tiêu"}</td>
        <td>${expense.category || expense.type || "Khác"}</td>
        <td>${formatCurrency(expense.amount)}</td>
        <td>${expense.image ? `<img src="${expense.image}" alt="Ảnh chi tiêu" />` : "-"}</td>
      `;

      expenseTableBody.appendChild(row);
    });

  renderChart(state);
}

function renderChart(state) {
  const canvas = document.getElementById("expenseChart");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const data = {};
  state.expenses.forEach((expense) => {
    const key = expense.category || expense.type || "Khác";
    data[key] = (data[key] || 0) + Number(expense.amount);
  });

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.textAlign = "center";
  ctx.font = "16px Inter, system-ui";
  ctx.fillStyle = "#475569";

  const categories = Object.keys(data);
  const values = Object.values(data);
  if (categories.length === 0) {
    ctx.fillText(
      "Chưa có chi tiêu để hiển thị biểu đồ",
      canvas.width / 2,
      canvas.height / 2,
    );
    return;
  }

  const maxValue = Math.max(...values);
  const paddingX = 60;
  const paddingY = 40;
  const chartWidth = canvas.width - paddingX * 2;
  const chartHeight = canvas.height - paddingY * 2;
  const barWidth = Math.min(64, chartWidth / categories.length - 20);

  ctx.strokeStyle = "#e2e8f0";
  ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i += 1) {
    const y = paddingY + (chartHeight / 4) * i;
    ctx.beginPath();
    ctx.moveTo(paddingX, y);
    ctx.lineTo(canvas.width - paddingX, y);
    ctx.stroke();
  }

  const colors = ["#3b82f6", "#10b981", "#f97316", "#8b5cf6", "#ec4899"];
  categories.forEach((category, index) => {
    const value = data[category];
    const x = paddingX + index * (barWidth + 24) + 12;
    const barHeight = maxValue === 0 ? 0 : (value / maxValue) * (chartHeight - 24);
    const y = paddingY + chartHeight - barHeight;

    ctx.fillStyle = colors[index % colors.length];
    ctx.fillRect(x, y, barWidth, barHeight);

    ctx.fillStyle = "#0f172a";
    ctx.font = "600 14px Inter, system-ui";
    ctx.fillText(formatCurrency(value), x + barWidth / 2, y - 10);

    ctx.fillStyle = "#475569";
    ctx.font = "13px Inter, system-ui";
    const labelX = x + barWidth / 2;
    const labelY = paddingY + chartHeight + 20;
    const lines = category.split(" ");
    lines.forEach((word, idx) => {
      ctx.fillText(word, labelX, labelY + idx * 16);
    });
  });
}

function toggleMode(showPhoto) {
  showPhotoMode.classList.toggle("active", showPhoto);
  showManualMode.classList.toggle("active", !showPhoto);
  photoMode.classList.toggle("hidden", !showPhoto);
  manualMode.classList.toggle("hidden", showPhoto);
}

function readImageFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Không thể đọc ảnh."));
    reader.readAsDataURL(file);
  });
}

showPhotoMode.addEventListener("click", () => toggleMode(true));
showManualMode.addEventListener("click", () => toggleMode(false));

cameraButton.addEventListener("click", () => {
  photoFile.click();
});

profileButton.addEventListener("click", () => {
  profileModal.classList.remove("hidden");
});

closeProfileModal.addEventListener("click", () => {
  profileModal.classList.add("hidden");
});

profileAvatar.addEventListener("change", async () => {
  const file = profileAvatar.files[0];
  if (!file) return;
  try {
    const dataUrl = await readImageFile(file);
    avatarPreviewImage.src = dataUrl;
    avatarPreviewImage.hidden = false;
    avatarPreviewText.hidden = true;
  } catch (error) {
    console.error(error);
  }
});

photoFile.addEventListener("change", async () => {
  const file = photoFile.files[0];
  if (!file) {
    photoPreviewContainer.hidden = true;
    return;
  }

  try {
    const dataUrl = await readImageFile(file);
    photoPreview.src = dataUrl;
    photoPreviewContainer.hidden = false;
  } catch (error) {
    console.error(error);
    photoPreviewContainer.hidden = true;
  }
});

profileForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const state = loadState();
  state.profile.name = profileName.value.trim();
  state.profile.email = profileEmail.value.trim();
  state.profile.budget = Number(profileBudget.value) || 0;
  if (avatarPreviewImage.src) {
    state.profile.avatar = avatarPreviewImage.src;
  }
  saveState(state);
  renderState(state);
  profileModal.classList.add("hidden");
  profileAvatar.value = "";
  alert("Hồ sơ đã được lưu.");
});

photoForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const file = photoFile.files[0];
  if (!file) {
    alert("Vui lòng chọn ảnh hàng hóa hoặc hóa đơn.");
    return;
  }

  const amount = Number(photoAmount.value);
  if (!amount || amount <= 0) {
    alert("Vui lòng nhập số tiền hợp lệ.");
    return;
  }

  try {
    const imageBase64 = await readImageFile(file);
    const state = loadState();
    state.expenses.push({
      id: Date.now(),
      date: new Date().toISOString(),
      title: "Chi tiêu qua ảnh",
      note: photoNote.value.trim(),
      category: "Ảnh",
      amount,
      type: "Chụp ảnh + số tiền",
      image: imageBase64,
    });
    saveState(state);
    renderState(state);
    photoForm.reset();
    photoPreviewContainer.hidden = true;
    alert("Chi tiêu đã được thêm thành công.");
  } catch (error) {
    console.error(error);
    alert("Không thể xử lý ảnh. Vui lòng thử lại.");
  }
});

manualForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = manualTitle.value.trim();
  const amount = Number(manualAmount.value);
  const category = manualCategory.value;
  const date = manualDate.value || new Date().toISOString();

  if (!title) {
    alert("Vui lòng nhập tên chi tiêu.");
    return;
  }

  if (!amount || amount <= 0) {
    alert("Vui lòng nhập số tiền hợp lệ.");
    return;
  }

  const state = loadState();
  state.expenses.push({
    id: Date.now(),
    date,
    title,
    note: "",
    category,
    amount,
    type: "Nhập tay",
    image: null,
  });
  saveState(state);
  renderState(state);
  manualForm.reset();
  alert("Chi tiêu đã được thêm thành công.");
});

window.addEventListener("DOMContentLoaded", () => {
  const state = loadState();
  renderState(state);
  toggleMode(true);
});
