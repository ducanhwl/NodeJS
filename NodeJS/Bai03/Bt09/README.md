# BÀI 09 — Làm việc với MongoDB: deleteOne() & deleteMany()

##  Mã nguồn `bai09.js`

---

##  Giải thích chi tiết từng dòng code

| Dòng | Nội dung | Giải thích |
|------|----------|------------|
| `require('mongodb')` | Import thư viện | Lấy class `MongoClient` từ package `mongodb` để kết nối server. |
| `uri` | Địa chỉ MongoDB | Chuỗi kết nối mặc định của MongoDB chạy local. |
| `dbName = 'qlsinhvien'` | Tên database | Database sẽ được tự động tạo nếu chưa tồn tại. |
| `collectionName = 'students_test'` | Tên collection | Collection riêng theo yêu cầu đề bài. |
| `new MongoClient(uri)` | Tạo client | Đối tượng client dùng để giao tiếp với server. |
| `await client.connect()` | Kết nối | Mở kết nối tới MongoDB. Vì là async nên dùng `await`. |
| `client.db(dbName)` | Chọn DB | Trả về đối tượng database. |
| `db.collection(collectionName)` | Chọn collection | Trả về đối tượng collection để thao tác CRUD. |
| `collection.deleteMany({})` | Xóa sạch | Xóa toàn bộ document cũ để tránh trùng lặp khi chạy lại. |
| `insertMany(students)` | Thêm nhiều | Chèn đồng thời 5 sinh viên, trả về `insertedCount`. |
| `deleteOne({ masv: 'SV002' })` | Xóa 1 | Xóa đúng **một** bản ghi khớp điều kiện. Trả về `deletedCount`. |
| `deleteMany({ diem: { $lt: 5 } })` | Xóa nhiều | Dùng toán tử `$lt` (less than) để xóa tất cả sinh viên có điểm dưới 5. |
| `find({}).toArray()` | Truy vấn | Lấy toàn bộ document còn lại, `toArray()` chuyển cursor thành mảng. |
| `finally { client.close() }` | Đóng kết nối | Luôn đóng kết nối dù thành công hay lỗi để tránh rò rỉ tài nguyên. |
| `main()` | Chạy chương trình | Gọi hàm async chính để bắt đầu thực thi. |

---

##  Chạy chương trình

```bash
node bai09.js
```

---

## Kết quả mẫu khi chạy

```
 Đã kết nối MongoDB thành công!
 Đã thêm 5 sinh viên vào collection "students_test"
  deleteOne() đã xóa 1 bản ghi (masv = SV002)
  deleteMany() đã xóa 2 bản ghi (diem < 5)

 TỔNG SỐ BẢN GHI ĐÃ XÓA: 3

 DANH SÁCH SINH VIÊN CÒN LẠI (2):
   1. SV001 - Nguyễn Văn An - Tuổi: 20 - Điểm: 8.5
   2. SV003 - Lê Văn Cường - Tuổi: 19 - Điểm: 6.5

 Đã đóng kết nối MongoDB.
```
