Chạy file bai01.js bằng Node.js:

    node bai01.js

Xem kết quả trên Terminal.



=== DANH SÁCH SINH VIÊN ĐẠT YÊU CẦU (Điểm >= 5) ===
[
  SinhVien { ma: 'SV01', hoTen: 'Nguyễn Văn An', tuoi: 20, diem: 8.5 },
  SinhVien { ma: 'SV03', hoTen: 'Lê Văn Cường', tuoi: 19, diem: 6.5 },
  SinhVien { ma: 'SV05', hoTen: 'Hoàng Văn Em', tuoi: 20, diem: 7 }
]

Cách thức thực hiện 

Khai báo class SinhVien

    class SinhVien {
      constructor(ma, hoTen, tuoi, diem) {
        this.ma = ma;
        this.hoTen = hoTen;
        this.tuoi = tuoi;
        this.diem = diem;
      }
    }

- Dùng class với constructor để tạo khuôn mẫu cho đối tượng sinh viên.
- Constructor nhận 4 tham số: ma, hoTen, tuoi, diem và gán vào this để tạo thuộc tính riêng cho từng instance.

Khai báo danh sách 5 sinh viên

    const danhSachSinhVien = [
      new SinhVien("SV01", "Nguyễn Văn An", 20, 8.5),
      new SinhVien("SV02", "Trần Thị Bình", 21, 4.0),
      new SinhVien("SV03", "Lê Văn Cường", 19, 6.5),
      new SinhVien("SV04", "Phạm Thị Dung", 22, 3.5),
      new SinhVien("SV05", "Hoàng Văn Em", 20, 7.0),
    ];

- Tạo mảng gồm 5 instance của SinhVien bằng từ khóa new.
- Mỗi instance tương ứng 1 sinh viên với mã, họ tên, tuổi, điểm khác nhau.

Arrow function lọc sinh viên đạt yêu cầu

    const locSinhVienDat = (danhSach) => danhSach.filter((sv) => sv.diem >= 5);

- Dùng arrow function (danhSach) => ... để định nghĩa hàm lọc.
- Bên trong dùng phương thức Array.filter() của JavaScript.
- Callback (sv) => sv.diem >= 5 là arrow function con, trả về true nếu sinh viên có điểm >= 5 thì được giữ lại trong mảng kết quả.

Gọi hàm và hiển thị kết quả

    const ketQua = locSinhVienDat(danhSachSinhVien);
    console.log("=== DANH SÁCH SINH VIÊN ĐẠT YÊU CẦU (Điểm >= 5) ===");
    console.log(ketQua);

- Gọi hàm locSinhVienDat với mảng sinh viên ban đầu.
- In tiêu đề + mảng kết quả ra Terminal bằng console.log().


