function validateBook(body, { isEdit = false } = {}) {
  const errors = [];
  const { id, title, author, genre, year, quantity } = body;

  if (!isEdit) {
    if (!id || !/^B\d{3,}$/.test(String(id).trim())) {
      errors.push('Mã sách phải có dạng B + ít nhất 3 chữ số (ví dụ: B013).');
    }
  }
  if (!title || title.trim().length < 2) {
    errors.push('Tên sách phải có ít nhất 2 ký tự.');
  }
  if (!author || author.trim().length < 2) {
    errors.push('Tác giả phải có ít nhất 2 ký tự.');
  }
  if (!genre || !genre.trim()) {
    errors.push('Vui lòng nhập thể loại.');
  }

  const y = Number(year);
  const currentYear = new Date().getFullYear();
  if (!Number.isInteger(y) || y < 1000 || y > currentYear) {
    errors.push(`Năm xuất bản phải là số nguyên trong khoảng 1000 – ${currentYear}.`);
  }

  const q = Number(quantity);
  if (!Number.isInteger(q) || q < 0 || q > 10000) {
    errors.push('Số lượng phải là số nguyên từ 0 đến 10000.');
  }

  return {
    errors,
    data: {
      id: id ? String(id).trim().toUpperCase() : undefined,
      title: (title || '').trim(),
      author: (author || '').trim(),
      genre: (genre || '').trim(),
      year: y,
      quantity: q
    }
  };
}

module.exports = { validateBook };