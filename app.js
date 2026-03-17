// =======================
// CONFIG
// =======================

// DOMAIN R2 (đổi nếu cần)
const BASE_URL = "https://pub-3c8675af56de45118d7bb05bd26b0d00.r2.dev";

// map tab -> folder R2
const DATA_MAP = {
  tainguyen: "Tainguyen",
  phanmem: "Phanmem",
  jsx: "JSX",
  panel: "Panel",
  video: "Video"
};

// =======================
// TAB SWITCH
// =======================

const buttons = document.querySelectorAll(".menu button");
const tabs = document.querySelectorAll(".tab");

buttons.forEach(btn => {
  btn.addEventListener("click", () => {

    // reset active
    buttons.forEach(b => b.classList.remove("active"));
    tabs.forEach(t => t.classList.remove("active"));

    // active mới
    btn.classList.add("active");

    const tabId = btn.dataset.tab;
    const tab = document.getElementById(tabId);

    if (tab) tab.classList.add("active");

    // load data nếu có map
    if (DATA_MAP[tabId]) {
      loadData(tabId);
    }
  });
});

// =======================
// LOAD DATA FROM R2
// =======================

async function loadData(type) {
  const container = document.getElementById("product-list");

  if (!container) return;

  container.innerHTML = "Đang tải...";

  const url = `${BASE_URL}/${DATA_MAP[type]}/data.json`;

  console.log("LOAD:", url);

  try {
    const res = await fetch(url);

    console.log("STATUS:", res.status);

    if (!res.ok) throw new Error("Fetch lỗi");

    const data = await res.json();

    console.log("DATA:", data);

    if (!Array.isArray(data)) {
      throw new Error("JSON sai format");
    }

    renderProducts(data);

  } catch (err) {
    console.error("LỖI LOAD:", err);
    container.innerHTML = "❌ Không load được dữ liệu";
  }
}

// =======================
// RENDER PRODUCT
// =======================

function renderProducts(data) {
  const container = document.getElementById("product-list");

  container.innerHTML = "";

  if (data.length === 0) {
    container.innerHTML = "Không có sản phẩm";
    return;
  }

  data.forEach(item => {

    const div = document.createElement("div");
    div.className = "product";

    div.innerHTML = `
      <img src="${item.thumbnail}" onerror="this.src='assets/fallback.jpg'">
      
      <div class="product-info">
        <h4>${item.name || "Không tên"}</h4>
        <p>${formatPrice(item.price)}</p>
      </div>
    `;

    // CLICK
    div.addEventListener("click", () => handleClick(item));

    container.appendChild(div);
  });
}

// =======================
// CLICK LOGIC
// =======================

function handleClick(item) {

  if (!item) return;

  // mở quảng cáo
  if (item.adlink) {
    window.open(item.adlink, "_blank");
  }

  // delay rồi chuyển link thật
  if (item.reallink) {
    setTimeout(() => {
      window.location.href = item.reallink;
    }, 3000);
  }
}

// =======================
// FORMAT GIÁ
// =======================

function formatPrice(price) {
  if (!price || price == 0) return "Free";

  return price.toLocaleString("vi-VN") + "đ";
}

// =======================
// AUTO LOAD TAB ĐẦU
// =======================

window.addEventListener("DOMContentLoaded", () => {
  const defaultTab = document.querySelector(".menu button.active");

  if (defaultTab) {
    const tabId = defaultTab.dataset.tab;

    if (DATA_MAP[tabId]) {
      loadData(tabId);
    }
  }
});