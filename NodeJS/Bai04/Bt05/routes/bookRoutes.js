const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/bookController');

router.get('/',         ctrl.index);      // danh sách + tìm kiếm
router.get('/new',      ctrl.newForm);    // form thêm
router.post('/',        ctrl.create);     // tạo mới
router.get('/:id',      ctrl.detail);     // chi tiết
router.get('/:id/edit', ctrl.editForm);   // form sửa
router.post('/:id',     ctrl.update);     // cập nhật
router.post('/:id/delete', ctrl.remove);  // xóa

module.exports = router;