const express = require("express");
const data = require("./data/products");
const view = require("./views");

const app = express();
app.use(express.urlencoded({ extended: true }));

/* ---------------- helpers ---------------- */
const qs = (v) => (Array.isArray(v) ? (v.length ? String(v[0]) : "") : v == null ? "" : String(v));

const getCategories = () => [...new Set(data.map((p) => p.category))].sort();

const sortItems = (items, sort) => {
  const arr = [...items];
  if (sort === "price_asc")  arr.sort((a, b) => a.price - b.price);
  if (sort === "price_desc") arr.sort((a, b) => b.price - a.price);
  if (sort === "name_asc")   arr.sort((a, b) => a.name.localeCompare(b.name, "vi"));
  return arr;
};

const nextId = () => {
  const max = data.reduce((m, p) => {
    const match = String(p.id).match(/(\d+)$/);
    return Math.max(m, match ? Number(match[1]) : 0);
  }, 0);
  return "SP" + String(max + 1).padStart(3, "0");
};

// Validate + trả về { values, errors }
const parseProduct = (body) => {
  const name     = (body.name     || "").trim();
  const priceRaw = (body.price    || "").trim();
  const category = (body.category || "").trim();
  const image    = (body.image    || "").trim();

  const errors = [];
  const price = Number(priceRaw);

  if (!name) errors.push("Tên sản phẩm không được để trống");
  if (priceRaw === "" || !Number.isFinite(price) || price < 0)
    errors.push("Giá phải là số không âm");
  if (!category) errors.push("Danh mục không được để trống");
  if (image && !/^https?:\/\//i.test(image))
    errors.push("URL ảnh phải bắt đầu bằng http:// hoặc https://");

  return { values: { name, price, category, image }, errors };
};

/* ---------------- 1. Danh sách ---------------- */
app.get("/products", (req, res) => {
  res.send(view.products(data, getCategories()));
});

/* ---------------- 2. Form thêm (đứng TRƯỚC /:id) ---------------- */
app.get("/products/new", (req, res) => {
  res.send(view.productForm({ categories: getCategories(), mode: "add" }));
});

/* ---------------- 3. Tạo sản phẩm ---------------- */
app.post("/products", (req, res) => {
  const { values, errors } = parseProduct(req.body);
  if (errors.length) {
    return res
      .status(400)
      .send(view.productForm({ product: values, categories: getCategories(), error: errors.join(". "), mode: "add" }));
  }
  const newId = nextId();
  data.push({ id: newId, ...values });
  res.redirect(`/products/${newId}`);
});

/* ---------------- 4. Form SỬA ---------------- */
app.get("/products/:id/edit", (req, res) => {
  const p = data.find((x) => x.id === req.params.id);
  if (!p) {
    return res.status(404).send(view.notFound(`Không tìm thấy sản phẩm có mã "${req.params.id}".`));
  }
  res.send(view.productForm({ product: p, categories: getCategories(), mode: "edit" }));
});

/* ---------------- 5. Cập nhật sản phẩm ---------------- */
app.post("/products/:id/edit", (req, res) => {
  const idx = data.findIndex((x) => x.id === req.params.id);
  if (idx === -1) {
    return res.status(404).send(view.notFound(`Không tìm thấy sản phẩm có mã "${req.params.id}".`));
  }
  const { values, errors } = parseProduct(req.body);
  if (errors.length) {
    return res.status(400).send(
      view.productForm({
        product: { id: req.params.id, ...values },
        categories: getCategories(),
        error: errors.join(". "),
        mode: "edit",
      })
    );
  }
  data[idx] = { ...data[idx], ...values }; // giữ nguyên id
  res.redirect(`/products/${req.params.id}`);
});

/* ---------------- 6. XÓA sản phẩm ---------------- */
app.post("/products/:id/delete", (req, res) => {
  const idx = data.findIndex((x) => x.id === req.params.id);
  if (idx === -1) {
    return res.status(404).send(view.notFound(`Không tìm thấy sản phẩm có mã "${req.params.id}".`));
  }
  data.splice(idx, 1);
  res.redirect("/products");
});

/* ---------------- 7. Chi tiết (đặt SAU /new, /:id/edit, /:id/delete) ---------------- */
app.get("/products/:id", (req, res) => {
  const p = data.find((x) => x.id === req.params.id);
  if (!p) {
    return res.status(404).send(view.notFound(`Không tìm thấy sản phẩm có mã "${req.params.id}".`));
  }
  res.send(view.detail(p));
});

/* ---------------- 8. Tìm kiếm ---------------- */
app.get("/search", (req, res) => {
  const keyword = qs(req.query.name).trim();
  if (!keyword) return res.send(view.search({ keyword: "", items: [], message: "" }));

  const terms = keyword.toLowerCase().split(/\s+/).filter(Boolean);
  const items = data.filter((p) => {
    const hay = `${p.name} ${p.category}`.toLowerCase();
    return terms.every((t) => hay.includes(t));
  });

  res.send(
    view.search({
      keyword,
      items,
      message: items.length === 0 ? "Không tìm thấy sản phẩm nào phù hợp." : "",
    })
  );
});

/* ---------------- 9. Lọc ---------------- */
app.get("/filter", (req, res) => {
  const rawMaxPrice = qs(req.query.maxPrice).trim();
  const rawCategory = qs(req.query.category).trim();
  const rawSort     = qs(req.query.sort).trim();

  const hasMaxPrice = rawMaxPrice !== "";
  const hasCategory = rawCategory !== "";
  const hasSort     = rawSort !== "";

  if (!hasMaxPrice && !hasCategory && !hasSort) {
    return res.send(
      view.filter({ maxPrice: null, category: "", sort: "", items: [], message: "", categories: getCategories() })
    );
  }

  let maxPrice = null;
  if (hasMaxPrice) {
    maxPrice = Number(rawMaxPrice);
    if (!Number.isFinite(maxPrice) || maxPrice < 0) {
      return res.status(400).send(
        view.filter({
          maxPrice: null,
          category: rawCategory,
          sort: rawSort,
          items: [],
          message: "maxPrice phải là số không âm. Ví dụ: /filter?maxPrice=10000000",
          categories: getCategories(),
        })
      );
    }
  }

  let items = data;
  if (maxPrice !== null) items = items.filter((p) => p.price <= maxPrice);
  if (hasCategory) {
    const lc = rawCategory.toLowerCase();
    items = items.filter((p) => p.category.toLowerCase() === lc);
  }
  items = sortItems(items, rawSort);

  res.send(
    view.filter({
      maxPrice,
      category: rawCategory,
      sort: rawSort,
      items,
      message: items.length === 0 ? "Không có sản phẩm nào phù hợp với điều kiện." : "",
      categories: getCategories(),
    })
  );
});

/* ---------------- 10. API JSON ---------------- */
app.get("/api/products", (req, res) => res.json(data));
app.get("/api/products/:id", (req, res) => {
  const p = data.find((x) => x.id === req.params.id);
  if (!p) return res.status(404).json({ error: "Not found" });
  res.json(p);
});

/* ---------------- 11. Mặc định + 404 ---------------- */
app.get("/", (req, res) => res.redirect("/products"));
app.use((req, res) => {
  res.status(404).send(view.notFound(`Không tìm thấy đường dẫn "${req.originalUrl}".`));
});

/* ---------------- 12. Khởi động ---------------- */
const PORT = process.env.PORT || 3000;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`✅ ${process.env.SITE_NAME || "TechShop VN"} – http://localhost:${PORT}`);
});