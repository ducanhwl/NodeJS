const Book = require('../models/bookModel');
const { validateBook } = require('../utils/validator');

// GET /books — danh sách + tìm kiếm
exports.index = (req, res) => {
  const q = req.query.q || '';
  const books = Book.search(q);
  res.render('books/index', {
    title: 'Danh sách sách',
    books,
    q,
    total: books.length
  });
};

// GET /books/:id — chi tiết
exports.detail = (req, res, next) => {
  const book = Book.getById(req.params.id);
  if (!book) {
    const err = new Error(`Không tìm thấy sách với mã "${req.params.id}".`);
    err.status = 404;
    return next(err);
  }
  res.render('books/detail', { title: book.title, book });
};

// GET /books/new — form thêm
exports.newForm = (req, res) => {
  res.render('books/new', { title: 'Thêm sách mới', errors: [], values: {} });
};

// POST /books — xử lý thêm
exports.create = (req, res) => {
  const { errors, data } = validateBook(req.body);

  if (data.id && Book.getById(data.id)) {
    errors.push(`Mã sách "${data.id}" đã tồn tại trong thư viện.`);
  }

  if (errors.length) {
    return res.status(400).render('books/new', {
      title: 'Thêm sách mới',
      errors,
      values: req.body
    });
  }

  Book.create(data);
  res.redirect('/books');
};

// GET /books/:id/edit — form sửa
exports.editForm = (req, res, next) => {
  const book = Book.getById(req.params.id);
  if (!book) {
    const err = new Error('Không tìm thấy sách để sửa.');
    err.status = 404;
    return next(err);
  }
  res.render('books/edit', { title: 'Sửa sách', book, errors: [] });
};

// POST /books/:id — xử lý cập nhật
exports.update = (req, res, next) => {
  const book = Book.getById(req.params.id);
  if (!book) {
    const err = new Error('Không tìm thấy sách để cập nhật.');
    err.status = 404;
    return next(err);
  }

  const { errors, data } = validateBook(req.body, { isEdit: true });
  if (errors.length) {
    return res.status(400).render('books/edit', {
      title: 'Sửa sách',
      book: { ...book, ...req.body },
      errors
    });
  }

  Book.update(req.params.id, data);
  res.redirect(`/books/${req.params.id}`);
};

// POST /books/:id/delete — xóa
exports.remove = (req, res, next) => {
  const ok = Book.remove(req.params.id);
  if (!ok) {
    const err = new Error('Không tìm thấy sách để xóa.');
    err.status = 404;
    return next(err);
  }
  res.redirect('/books');
};