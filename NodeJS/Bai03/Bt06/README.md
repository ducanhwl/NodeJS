# xulyDiem.js — Module Xử Lý Điểm

Module JavaScript (CommonJS) tính **điểm trung bình** và **xếp loại học tập** cho 3 môn.

##  Cài đặt & Sử dụng

##  Giải thích code

### 1. `tinhDiemTrungBinh(d1, d2, d3)`

```javascript
function tinhDiemTrungBinh(d1, d2, d3) {
    return (d1 + d2 + d3) / 3;
}
```

| Dòng | Ý nghĩa |
|---|---|
| `/** ... */` (JSDoc) | Tài liệu mô tả tham số & kiểu trả về, IDE dùng để gợi ý |
| `function tinhDiemTrungBinh(d1, d2, d3)` | Khai báo hàm với 3 tham số là điểm 3 môn |
| `(d1 + d2 + d3) / 3` | Cộng 3 điểm rồi chia 3 → trung bình cộng |
| `return` | Trả kết quả về nơi gọi (số thực, chưa làm tròn) |

### 2. `xepLoai(dtb)`

```javascript
function xepLoai(dtb) {
    if (dtb >= 8)   return 'Giỏi';
    if (dtb >= 6.5) return 'Khá';
    if (dtb >= 5)   return 'Trung bình';
    return 'Yếu';
}
```

| Dòng | Ý nghĩa |
|---|---|
| `if (dtb >= 8)` | ĐTB từ 8 trở lên → **Giỏi**, `return` thoát hàm ngay |
| `if (dtb >= 6.5)` | Còn lại & ≥ 6.5 → **Khá** (6.5 ≤ dtb < 8) |
| `if (dtb >= 5)` | Còn lại & ≥ 5 → **Trung bình** (5 ≤ dtb < 6.5) |
| `return 'Yếu'` | Fallback mặc định khi dtb < 5 |

### 3. Xuất module

```javascript
module.exports = {
    tinhDiemTrungBinh,
    xepLoai
};
```

| Thành phần | Ý nghĩa |
|---|---|
| `module.exports` | Đối tượng CommonJS chia sẻ ra ngoài |
| `{ tinhDiemTrungBinh, xepLoai }` | Object shorthand — tương đương `{ tinhDiemTrungBinh: tinhDiemTrungBinh, ... }` |

##  Bảng xếp loại

| Khoảng ĐTB | Xếp loại |
|---|---|
| `dtb ≥ 8.0` |  Giỏi |
| `6.5 ≤ dtb < 8.0` |  Khá |
| `5.0 ≤ dtb < 6.5` |  Trung bình |
| `dtb < 5.0` |  Yếu |

##  Ví dụ

```javascript
tinhDiemTrungBinh(9, 8, 9);   // 8.67 → 'Giỏi'
tinhDiemTrungBinh(6, 5.5, 5); // 5.5  → 'Trung bình'
tinhDiemTrungBinh(4, 4, 3);   // 3.67 → 'Yếu'
```
