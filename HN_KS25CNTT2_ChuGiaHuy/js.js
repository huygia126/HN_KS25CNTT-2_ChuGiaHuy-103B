let products = [];
let isEdit = false;
let editId = null;

window.onload = function () {
  const data = localStorage.getItem("products");
  if (data) {
    products = JSON.parse(data);
  } else {
    products = getDefaultProducts();
  }
  renderTable();
};

function getDefaultProducts() {
  return [
    { id: 1, name: "Laptop Dell XPS 13", price: 28500000, stock: 12 },
    { id: 2, name: "Chuột Logitech MX Master", price: 1850000, stock: 34 },
    { id: 3, name: "Bàn phím Keychron K2", price: 2200000, stock: 7 },
    { id: 4, name: "Áo thun Basic Uniqlo", price: 390000, stock: 0 },
    { id: 5, name: "Cà phê rang xay 500g", price: 185000, stock: 58 }
  ];
}

function formatPrice(num) {
  return num.toLocaleString("vi-VN") + " $";
}
function saveData() {
  localStorage.setItem("products", JSON.stringify(products));
}
function validate(name, price, stock) {
  if (!name) {
    alert("Vui lòng nhập tên sản phẩm.");
    return false;
  }

  const exists = products.some(
    p => p.name.toLowerCase() === name.toLowerCase() && p.id !== editId
  );
  if (exists) {
    alert("Tên sản phẩm đã tồn tại.");
    return false;
  }

  if (price <= 0 || isNaN(price)) {
    alert("Giá phải là số dương lớn hơn 0.");
    return false;
  }

  if (!Number.isInteger(stock) || stock < 0) {
    alert("Tồn kho phải là số nguyên lớn hơn hoặc bằng 0.");
    return false;
  }

  return true;
}
function submitForm() {
  const name = document.getElementById("iName").value.trim();
  const price = Number(document.getElementById("iPrice").value);
  const stock = Number(document.getElementById("iStock").value);

  if (!validate(name, price, stock)) return;

  if (isEdit) {
    const index = products.findIndex(p => p.id === editId);
    products[index] = { id: editId, name, price, stock };
    alert("Cập nhật sản phẩm thành công!");
  } else {
    const newId =
      products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;

    products.push({ id: newId, name, price, stock });
    alert("Thêm sản phẩm thành công!");
  }

  saveData();
  renderTable();
  resetForm();
}
function renderTable(list = products) {
  const tbody = document.getElementById("tbody");
  const empty = document.getElementById("emptyState");

  tbody.innerHTML = "";

  if (list.length === 0) {
    empty.style.display = "block";
    return;
  } else {
    empty.style.display = "none";
  }

  list.forEach((p, index) => {
    const tr = `
      <tr>
        <td>${index + 1}</td>
        <td>${p.name}</td>
        <td>${formatPrice(p.price)}</td>
        <td class="center"><b>${p.stock}</b></td>
        <td>
          <button onclick="editProduct(${p.id})">sửa</button>
          <button onclick="deleteProduct(${p.id})">xóa</button>
        </td>
      </tr>
    `;
    tbody.innerHTML += tr;
  });

  document.getElementById("totalBadge").innerText =
    list.length + " sản phẩm";
}
function resetForm() {
  document.getElementById("iName").value = "";
  document.getElementById("iPrice").value = "";
  document.getElementById("iStock").value = "";

  isEdit = false;
  editId = null;

  document.getElementById("formTitle").innerText =
    "Thêm sản phẩm mới";
  document.getElementById("btnSubmit").innerText =
    "Thêm sản phẩm";
}
function editProduct(id) {
  const p = products.find(p => p.id === id);

  document.getElementById("iName").value = p.name;
  document.getElementById("iPrice").value = p.price;
  document.getElementById("iStock").value = p.stock;

  isEdit = true;
  editId = id;

  document.getElementById("formTitle").innerText =
    "Chỉnh sửa sản phẩm";
  document.getElementById("btnSubmit").innerText =
    "Lưu thay đổi";
}
function deleteProduct(id) {
  if (!confirm("Bạn có chắc muốn xóa sản phẩm không?")) return;

  products = products.filter(p => p.id !== id);

  saveData();
  renderTable();

  alert("Xóa sản phẩm thành công!");
}
