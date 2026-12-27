// views/index.js – HTML render bằng template literal, escape XSS
const esc = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const vnd = (n) => Number(n).toLocaleString("vi-VN") + " ₫";

const SITE_NAME = process.env.SITE_NAME || "TechShop VN";

const CAT_COLORS = {
  "Điện thoại": "3b82f6",
  "Laptop":     "8b5cf6",
  "Phụ kiện":   "10b981",
  "Tablet":     "f59e0b",
  "Đồng hồ":    "ec4899",
};

const defaultImage = (name, category) => {
  const color = CAT_COLORS[category] || "6b7280";
  return `https://placehold.co/600x400/${color}/fff?text=${encodeURIComponent(name)}`;
};

const productImage = (p) => p.image || defaultImage(p.name, p.category);

/* ---------------- Layout ---------------- */
const header = () => `
<header class="site-header">
  <a href="/products" class="brand"> ${esc(SITE_NAME)}</a>
  <nav>
    <a href="/products"> Sản phẩm</a>
    <a href="/search"> Tìm kiếm</a>
    <a href="/filter"> Lọc giá</a>
    <a href="/products/new"> Thêm SP</a>
  </nav>
</header>`;

const page = (title, body) => `<!DOCTYPE html>
<html lang="vi"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)} – ${esc(SITE_NAME)}</title>
<style>
  *{box-sizing:border-box}
  body{font-family:system-ui,Arial,sans-serif;max-width:960px;margin:0 auto;padding:0 16px 32px;color:#222;line-height:1.5}
  .site-header{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;padding:14px 0;margin-bottom:16px;border-bottom:2px solid #eee}
  .brand{font-size:1.3em;font-weight:800;color:#0366d6;text-decoration:none;letter-spacing:.5px}
  .brand:hover{text-decoration:none;color:#0251a8}
  nav a{margin-right:12px;color:#0366d6;font-weight:600;text-decoration:none;font-size:.95em}
  nav a:hover{text-decoration:underline}
  form.bar{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0;padding:12px;background:#fafafa;border:1px solid #eee;border-radius:8px}
  form.bar input,form.bar select{padding:6px 8px;border:1px solid #ccc;border-radius:6px;font-size:14px;min-width:140px}
  form.bar button{padding:6px 14px;border:0;border-radius:6px;background:#0366d6;color:#fff;font-weight:600;cursor:pointer}
  form.bar button:hover{background:#0251a8}
  form.bar a.reset{padding:6px 12px;color:#666;text-decoration:none;align-self:center;font-size:14px}
  ul.products{list-style:none;padding:0;margin:0}
  ul.products li{display:flex;gap:14px;align-items:center;padding:10px;margin-bottom:8px;background:#fff;border:1px solid #eee;border-radius:8px;transition:border-color .15s}
  ul.products li:hover{border-color:#0366d6}
  ul.products img{width:90px;height:66px;object-fit:cover;border-radius:6px;flex-shrink:0;background:#eee}
  .info{flex:1;min-width:0}
  .price{color:#c0392b;font-weight:700}
  .cat{display:inline-block;padding:1px 8px;background:#eef;border-radius:999px;font-size:.85em;color:#336}
  .msg{padding:10px 12px;background:#fff3cd;border:1px solid #ffeeba;border-radius:6px}
  .empty{padding:16px;background:#f8f9fa;border:1px dashed #ccc;border-radius:8px;text-align:center;color:#666}
  .muted{color:#666;font-size:.9em;margin:6px 0}
  a{color:#0366d6;text-decoration:none}
  a:hover{text-decoration:underline}
  .detail{display:grid;grid-template-columns:minmax(240px,1fr) 1fr;gap:20px;align-items:start}
  .detail img{width:100%;max-width:420px;border-radius:10px;background:#eee}
  @media(max-width:640px){.detail{grid-template-columns:1fr}}
  .actions{display:flex;gap:8px;margin-top:16px;flex-wrap:wrap}
  .btn{display:inline-flex;align-items:center;gap:4px;padding:8px 16px;border-radius:6px;font-weight:600;font-size:14px;border:0;cursor:pointer;text-decoration:none}
  .btn:hover{text-decoration:none}
  .btn-edit{background:#0366d6;color:#fff}
  .btn-edit:hover{background:#0251a8}
  .btn-delete{background:#dc2626;color:#fff}
  .btn-delete:hover{background:#b91c1c}
  .btn-cancel{background:#e5e7eb;color:#333}
  .btn-cancel:hover{background:#d1d5db}
  form.add-form{display:grid;gap:12px;max-width:520px;padding:16px;background:#fafafa;border:1px solid #eee;border-radius:8px}
  form.add-form div{display:grid;gap:4px}
  form.add-form label{font-weight:600;font-size:14px}
  form.add-form input{padding:8px 10px;border:1px solid #ccc;border-radius:6px;font-size:14px}
  form.add-form small{color:#666;font-size:12px}
  form.add-form .form-actions{display:flex;gap:8px;align-items:center}
  form.add-form button{padding:10px 16px;background:#0366d6;color:#fff;border:0;border-radius:6px;font-weight:600;cursor:pointer}
  form.add-form button:hover{background:#0251a8}
</style></head><body>
${header()}
${body}</body></html>`;

/* ---------------- Forms chung ---------------- */
const searchForm = (value = "") => `
<form class="bar" method="GET" action="/search">
  <input name="name" placeholder="Nhập tên sản phẩm…" value="${esc(value)}" required>
  <button type="submit"> Tìm</button>
  <a class="reset" href="/search">Xóa</a>
</form>`;

const filterForm = ({ maxPrice = "", category = "", sort = "" } = {}, categories = []) => `
<form class="bar" method="GET" action="/filter">
  <input name="maxPrice" type="number" min="0" step="100000" placeholder="Giá tối đa (₫)" value="${esc(maxPrice)}">
  <select name="category">
    <option value="">-- Tất cả danh mục --</option>
    ${categories.map((c) => `<option value="${esc(c)}" ${c === category ? "selected" : ""}>${esc(c)}</option>`).join("")}
  </select>
  <select name="sort">
    <option value="">-- Sắp xếp --</option>
    <option value="price_asc"  ${sort === "price_asc"  ? "selected" : ""}>Giá tăng dần</option>
    <option value="price_desc" ${sort === "price_desc" ? "selected" : ""}>Giá giảm dần</option>
    <option value="name_asc"   ${sort === "name_asc"   ? "selected" : ""}>Tên A→Z</option>
  </select>
  <button type="submit"> Lọc</button>
  <a class="reset" href="/filter">Xóa</a>
</form>`;

/* ---------------- Product list ---------------- */
const listItems = (items) => `
<ul class="products">
  ${items
    .map(
      (p) => `
  <li>
    <img src="${esc(productImage(p))}" alt="${esc(p.name)}"
         onerror="this.onerror=null;this.src='https://placehold.co/90x66/ccc/666?text=?'">
    <div class="info">
      <a href="/products/${esc(p.id)}"><b>${esc(p.name)}</b></a>
      <div><span class="price">${vnd(p.price)}</span> &nbsp;<span class="cat">${esc(p.category)}</span></div>
      <div class="muted">Mã: ${esc(p.id)}</div>
    </div>
  </li>`
    )
    .join("")}
</ul>`;

/* ---------------- /products ---------------- */
const products = (items, categories) =>
  page(
    "Danh sách sản phẩm",
    `<h1>Danh sách sản phẩm (${items.length})</h1>
     ${searchForm()}
     ${filterForm({}, categories)}
     <p><a href="/products/new"> Thêm sản phẩm mới</a></p>
     ${items.length ? listItems(items) : `<div class="empty">Chưa có sản phẩm nào.</div>`}`
  );

/* ---------------- /products/:id ---------------- */
const detail = (p) =>
  page(
    p.name,
    `<p><a href="/products">← Quay lại danh sách</a></p>
     <div class="detail">
       <img src="${esc(productImage(p))}" alt="${esc(p.name)}"
            onerror="this.onerror=null;this.src='https://placehold.co/600x400/ccc/666?text=?'">
       <div>
         <h1 style="margin-top:0">${esc(p.name)}</h1>
         <p><b>Mã sản phẩm:</b> ${esc(p.id)}</p>
         <p><b>Giá:</b> <span class="price" style="font-size:1.2em">${vnd(p.price)}</span></p>
         <p><b>Danh mục:</b> <span class="cat">${esc(p.category)}</span></p>
         <div class="actions">
           <a class="btn btn-edit" href="/products/${esc(p.id)}/edit"> Sửa</a>
           <form method="POST" action="/products/${esc(p.id)}/delete"
                 onsubmit="return confirm('Bạn có chắc muốn xóa sản phẩm \\'${esc(p.name).replace(/'/g, "\\\\'")}\\'?');"
                 style="display:inline">
             <button type="submit" class="btn btn-delete"> Xóa</button>
           </form>
         </div>
       </div>
     </div>`
  );

/* ---------------- /search ---------------- */
const search = ({ keyword = "", items = [], message = "" }) =>
  page(
    "Tìm kiếm sản phẩm",
    `<h1>Tìm kiếm sản phẩm</h1>
     ${searchForm(keyword)}
     ${keyword ? `<p class="muted">Kết quả cho <b>"${esc(keyword)}"</b> – <b>${items.length}</b> sản phẩm</p>` : ""}
     ${message ? `<div class="msg">${esc(message)}</div>` : ""}
     ${items.length ? listItems(items) : keyword ? `<div class="empty">Không tìm thấy sản phẩm nào phù hợp.</div>` : ""}
     <p><a href="/products">← Về danh sách</a></p>`
  );

/* ---------------- /filter ---------------- */
const filter = ({ maxPrice = null, category = "", sort = "", items = [], message = "", categories = [] }) =>
  page(
    "Lọc sản phẩm",
    `<h1>Lọc sản phẩm theo giá</h1>
     ${filterForm({ maxPrice: maxPrice ?? "", category, sort }, categories)}
     ${
       maxPrice !== null || category || sort
         ? `<p class="muted">Điều kiện:
              ${maxPrice !== null ? `Giá ≤ <b>${vnd(maxPrice)}</b>` : ""}
              ${category ? ` · Danh mục: <b>${esc(category)}</b>` : ""}
              ${sort ? ` · Sắp xếp: <b>${esc(sort)}</b>` : ""}
              – <b>${items.length}</b> sản phẩm</p>`
         : ""
     }
     ${message ? `<div class="msg">${esc(message)}</div>` : ""}
     ${
       items.length
         ? listItems(items)
         : maxPrice !== null || category || sort
         ? `<div class="empty">Không có sản phẩm nào phù hợp.</div>`
         : ""
     }
     <p><a href="/products">← Về danh sách</a></p>`
  );

/* ---------------- Form dùng chung cho Thêm + Sửa ---------------- */
const productForm = ({ product = {}, categories = [], error = "", mode = "add" } = {}) => {
  const isEdit = mode === "edit";
  const action = isEdit ? `/products/${esc(product.id)}/edit` : "/products";
  const cancelHref = isEdit ? `/products/${esc(product.id)}` : "/products";
  const pageTitle = isEdit ? `Sửa: ${product.name}` : "Thêm sản phẩm mới";
  const heading = isEdit
    ? `✏️ Sửa sản phẩm <small class="muted">(${esc(product.id)})</small>`
    : "➕ Thêm sản phẩm mới";
  const submitLabel = isEdit ? " Lưu thay đổi" : " Thêm sản phẩm";

  return page(
    pageTitle,
    `<h1>${heading}</h1>
     ${error ? `<div class="msg">${esc(error)}</div>` : ""}
     <form class="add-form" method="POST" action="${action}">
       <div>
         <label for="name">Tên sản phẩm *</label>
         <input id="name" name="name" required value="${esc(product.name || "")}">
       </div>
       <div>
         <label for="price">Giá (₫) *</label>
         <input id="price" name="price" type="number" min="0" step="1000" required value="${esc(product.price || "")}">
       </div>
       <div>
         <label for="category">Danh mục *</label>
         <input id="category" name="category" list="cats" required value="${esc(product.category || "")}">
         <datalist id="cats">
           ${categories.map((c) => `<option value="${esc(c)}">`).join("")}
         </datalist>
         <small>Chọn từ danh sách hoặc nhập danh mục mới</small>
       </div>
       <div>
         <label for="image">URL ảnh (tùy chọn)</label>
         <input id="image" name="image" type="url" placeholder="https://..." value="${esc(product.image || "")}">
         <small>Để trống → dùng ảnh placeholder theo danh mục</small>
       </div>
       <div class="form-actions">
         <button type="submit">${submitLabel}</button>
         <a class="btn btn-cancel" href="${cancelHref}">Hủy</a>
       </div>
     </form>`
  );
};

/* ---------------- 404 ---------------- */
const notFound = (message) =>
  page(
    "Không tìm thấy",
    `<h1>404 – Không tìm thấy</h1>
     <div class="msg">${esc(message)}</div>
     <p><a href="/products">← Về danh sách sản phẩm</a></p>`
  );

module.exports = { products, detail, search, filter, productForm, notFound };