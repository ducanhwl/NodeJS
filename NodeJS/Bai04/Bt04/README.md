
# Bt04 — Ứng dụng quản lý và tính điểm sinh viên

##  Chạy trên máy cá nhân (localhost)

###  Khởi động server

```bash
npm start
```

Terminal hiển thị:

```
Server đang chạy tại http://localhost:3000
```

<img width="474" height="103" alt="{647DA064-B0C7-44EB-9AE1-224AEB89D126}" src="https://github.com/user-attachments/assets/e33a097a-6537-4f32-9c47-2f8caae64bb5" />


###  Trang danh sách sinh viên

Mở trình duyệt tại `http://localhost:3000`. Ứng dụng tự chuyển về `/students`.

Lần đầu chạy, danh sách rỗng, có nút **+ Thêm sinh viên** và bảng thống kê:

<img width="1265" height="720" alt="{CFD5B75B-9DB4-4129-97EE-26E9E10858A8}" src="https://github.com/user-attachments/assets/87d2a5d4-65cd-4906-adf2-61db00ed74cb" />


### Thêm sinh viên

Bấm **+ Thêm sinh viên**, nhập họ tên và ba điểm thành phần:

<img width="1259" height="711" alt="{C4F875D4-6ECC-40E8-88BD-C0C5BAACB8D0}" src="https://github.com/user-attachments/assets/54626d34-3081-49e2-86af-7d9c467e2331" />


**Kiểm tra validation** — khi bỏ trống họ tên hoặc nhập điểm ngoài khoảng 0–10, form hiển thị danh sách lỗi tiếng Việt và giữ lại dữ liệu đã nhập:

<img width="1252" height="713" alt="{C2B60B45-B73A-47DB-A1B1-D3EEAEE0F2F1}" src="https://github.com/user-attachments/assets/c8cdb6f1-af9d-44d0-af02-d975f8c086a5" />


Submit hợp lệ, ứng dụng chuyển về danh sách kèm thông báo xanh và dòng sinh viên mới với ĐTB, xếp loại đã tính sẵn:

<img width="1259" height="714" alt="{348A2B8C-1E57-4120-99F6-CF914043F2CC}" src="https://github.com/user-attachments/assets/9e00661e-9288-40da-831a-8eebeab33b75" />


###  Xem chi tiết

Bấm vào tên sinh viên trong bảng để mở trang chi tiết:

<img width="1260" height="716" alt="{BAD41710-8033-4790-ADF2-615AB605FD24}" src="https://github.com/user-attachments/assets/381fea93-3b03-4a14-8911-d6a4c857ea9a" />


###  Sửa sinh viên

Bấm **Sửa**, form được điền sẵn dữ liệu hiện tại:

<img width="989" height="630" alt="{282EAE7A-2198-4B9F-B4DE-5FCDC03AB4F3}" src="https://github.com/user-attachments/assets/d518bc94-93cc-471f-82c9-29c57aa61bf3" />


Submit thành công, danh sách cập nhật ĐTB và xếp loại mới:

<img width="1157" height="607" alt="{8645149B-DFFD-40FB-8B6F-5DF1519E9E5B}" src="https://github.com/user-attachments/assets/40487b92-745a-474d-9e2e-03ec99d101dc" />



###  Xoá sinh viên

Bấm **Xoá**, trình duyệt hiện hộp thoại xác nhận (xoá dùng phương thức POST để tránh xoá nhầm):

<img width="765" height="410" alt="{69712051-EF1E-4E96-A2A7-766A5266D8B9}" src="https://github.com/user-attachments/assets/f063e9c0-5e13-41f9-8ffc-2ff9d6d205aa" />


Sau khi đồng ý, sinh viên bị xoá khỏi danh sách, thống kê được cập nhật:

<img width="733" height="386" alt="{0FA9442A-96AD-469B-85E4-F1F87841BFD8}" src="https://github.com/user-attachments/assets/d00c1399-9006-41d7-9686-b3a7d7b53081" />


### 4.8. Xử lý lỗi

- Truy cập `/students/999` (không tồn tại) → trang 404 "Không tìm thấy sinh viên".
- Truy cập đường dẫn lạ `/abc` → trang 404 "Không tìm thấy trang".
- Lỗi bất ngờ trong route → middleware xử lý lỗi (4 tham số, khai báo cuối cùng) render trang 500 và ghi log stack ra console.

<img width="816" height="298" alt="{DBC901DE-E11F-4766-8C26-F867015C1CFF}" src="https://github.com/user-attachments/assets/8d7cb1ff-e7d6-4fe5-b32a-61d2edce38af" />



## 5. Triển khai trên Render (free host)



### 5.2. Tạo Web Service trên Render

1. Đăng nhập [Render Dashboard](https://dashboard.render.com).
2. Chọn **New +** → **Web Service**.
3. Kết nối repo GitHub chứa thư mục `Bt04`.
4. Cấu hình:

| Trường | Giá trị |
|---|---|
| Environment | Node |
| Build Command | `npm install` |
| Start Command | `npm start` |
| Plan | Free |

5. Nhấn **Create Web Service** và chờ build.

![Cấu hình Render](images/13-render-config.png)

### 5.3. Kết quả deploy

Sau khi build xong, Render cung cấp URL công khai dạng:

**https://bt04-express.onrender.com**

![Ứng dụng đã chạy trên Render](images/14-render-live.png)

Chức năng trên môi trường deploy hoạt động giống hệt localhost: thêm, sửa, xoá, xem chi tiết, tính điểm và xếp loại.

![Kết quả tính điểm trên Render](images/15-render-result.png)

### 5.4. Cập nhật ứng dụng qua GitHub

Sau khi sửa mã nguồn ở máy cá nhân:

```bash
git add .
git commit -m "Cập nhật giao diện danh sách sinh viên"
git push origin main
```

Render tự động phát hiện commit mới, build lại và deploy lại không cần thao tác gì thêm. Đây là minh chứng cho yêu cầu *"thực hiện ít nhất một lần cập nhật ứng dụng trên hosting thông qua việc cập nhật mã nguồn GitHub"*.

![Render tự động redeploy](images/16-render-redeploy.png)


##  Tính năng và luồng xử lý

### Bảng route

| Phương thức | Đường dẫn | Chức năng |
|---|---|---|
| GET | `/` | Chuyển hướng về `/students` |
| GET | `/students` | Danh sách sinh viên + thống kê |
| GET | `/students/new` | Form thêm sinh viên |
| POST | `/students` | Tạo sinh viên mới (validate + lưu) |
| GET | `/students/:id` | Xem chi tiết |
| GET | `/students/:id/edit` | Form sửa sinh viên |
| POST | `/students/:id` | Cập nhật sinh viên |
| POST | `/students/:id/delete` | Xoá sinh viên |
| * | Không khớp | Trang 404 |
| — | Lỗi bất ngờ | Middleware error handler → trang 500 |

###  Công thức tính điểm

```
ĐTB = Điểm thường xuyên × 0.2
    + Điểm giữa kỳ    × 0.3
    + Điểm cuối kỳ    × 0.5
```

###  Xếp loại

| Khoảng ĐTB | Xếp loại |
|---|---|
| ĐTB ≥ 8.5 | Giỏi |
| 7.0 ≤ ĐTB < 8.5 | Khá |
| 5.0 ≤ ĐTB < 7.0 | Trung bình |
| ĐTB < 5.0 | Yếu |

###  Validation

- Họ tên: bắt buộc, 2–100 ký tự sau khi `trim`.
- Ba điểm thành phần: bắt buộc, là số thực trong khoảng `[0, 10]`.

Khi vi phạm, form hiển thị đầy đủ thông báo lỗi tiếng Việt và giữ lại dữ liệu người dùng đã nhập.

###  Middleware xử lý lỗi

```js
app.use((err, req, res, next) => {
  console.error(err.stack);
  if (res.headersSent) return next(err);
  res.status(err.status || 500).render('error', { ... });
});
```

- Có đủ 4 tham số `(err, req, res, next)`.
- Khai báo **sau cùng** trong `app.js`.
- Kiểm tra `res.headersSent` trước khi render để tránh treo request khi header đã được gửi.
