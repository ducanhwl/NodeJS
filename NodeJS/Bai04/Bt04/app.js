const express = require('express');
const path = require('path');
const { body, validationResult } = require('express-validator');
const store = require('./data/students');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// ---------- Validation rules dùng chung ----------
const studentRules = [
  body('fullName')
    .trim()
    .notEmpty().withMessage('Họ tên không được để trống.')
    .isLength({ min: 2, max: 100 }).withMessage('Họ tên phải từ 2 đến 100 ký tự.'),
  body('regular')
    .notEmpty().withMessage('Điểm thường xuyên không được để trống.')
    .isFloat({ min: 0, max: 10 }).withMessage('Điểm thường xuyên phải là số từ 0 đến 10.'),
  body('midterm')
    .notEmpty().withMessage('Điểm giữa kỳ không được để trống.')
    .isFloat({ min: 0, max: 10 }).withMessage('Điểm giữa kỳ phải là số từ 0 đến 10.'),
  body('final')
    .notEmpty().withMessage('Điểm cuối kỳ không được để trống.')
    .isFloat({ min: 0, max: 10 }).withMessage('Điểm cuối kỳ phải là số từ 0 đến 10.'),
];

function toStudentData(req) {
  return {
    fullName: req.body.fullName.trim(),
    regular: parseFloat(req.body.regular),
    midterm: parseFloat(req.body.midterm),
    final: parseFloat(req.body.final),
  };
}

// ---------- Trang chủ: chuyển về danh sách ----------
app.get('/', (req, res) => res.redirect('/students'));

// ---------- READ: danh sách ----------
app.get('/students', (req, res) => {
  res.render('students', {
    title: 'Danh sách sinh viên',
    students: store.list(),
    stats: store.stats(),
    flash: req.query.msg || null,
  });
});

// ---------- CREATE: form + submit ----------
app.get('/students/new', (req, res) => {
  res.render('student-form', {
    title: 'Thêm sinh viên',
    mode: 'create',
    action: '/students',
    errors: [],
    old: {},
  });
});

app.post('/students', studentRules, (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).render('student-form', {
      title: 'Thêm sinh viên',
      mode: 'create',
      action: '/students',
      errors: errors.array(),
      old: req.body,
    });
  }
  try {
    const s = store.create(toStudentData(req));
    res.redirect(
      '/students?msg=' + encodeURIComponent('Đã thêm ' + s.fullName)
    );
  } catch (err) {
    next(err);
  }
});

// ---------- READ: chi tiết ----------
app.get('/students/:id', (req, res) => {
  const s = store.find(req.params.id);
  if (!s) {
    return res.status(404).render('error', {
      title: 'Không tìm thấy sinh viên',
      status: 404,
      message: 'Sinh viên bạn tìm không tồn tại.',
    });
  }
  res.render('student-detail', { title: 'Chi tiết sinh viên', student: s });
});

// ---------- UPDATE: form + submit ----------
app.get('/students/:id/edit', (req, res) => {
  const s = store.find(req.params.id);
  if (!s) {
    return res.status(404).render('error', {
      title: 'Không tìm thấy sinh viên',
      status: 404,
      message: 'Sinh viên bạn muốn sửa không tồn tại.',
    });
  }
  res.render('student-form', {
    title: 'Sửa sinh viên',
    mode: 'edit',
    action: `/students/${s.id}`,
    errors: [],
    old: s,
  });
});

app.post('/students/:id', studentRules, (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).render('student-form', {
      title: 'Sửa sinh viên',
      mode: 'edit',
      action: `/students/${req.params.id}`,
      errors: errors.array(),
      old: { ...req.body, id: req.params.id },
    });
  }
  try {
    const updated = store.update(req.params.id, toStudentData(req));
    if (!updated) {
      return res.status(404).render('error', {
        title: 'Không tìm thấy sinh viên',
        status: 404,
        message: 'Sinh viên bạn muốn sửa không tồn tại.',
      });
    }
    res.redirect(
      '/students?msg=' + encodeURIComponent('Đã cập nhật ' + updated.fullName)
    );
  } catch (err) {
    next(err);
  }
});

// ---------- DELETE ----------
app.post('/students/:id/delete', (req, res, next) => {
  try {
    const s = store.find(req.params.id);
    if (!s) {
      return res.status(404).render('error', {
        title: 'Không tìm thấy sinh viên',
        status: 404,
        message: 'Sinh viên bạn muốn xoá không tồn tại.',
      });
    }
    const name = s.fullName;
    store.remove(req.params.id);
    res.redirect(
      '/students?msg=' + encodeURIComponent('Đã xoá ' + name)
    );
  } catch (err) {
    next(err);
  }
});

// ---------- 404 + Error handler ----------
app.use((req, res) => {
  res.status(404).render('error', {
    title: 'Không tìm thấy trang',
    status: 404,
    message: 'Đường dẫn bạn truy cập không tồn tại.',
  });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  if (res.headersSent) return next(err);
  res.status(err.status || 500).render('error', {
    title: 'Lỗi hệ thống',
    status: err.status || 500,
    message: 'Đã xảy ra lỗi trong quá trình xử lý. Vui lòng thử lại.',
  });
});

app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});