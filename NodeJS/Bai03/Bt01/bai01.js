// bai01.js
class SinhVien {
  constructor(ma, hoTen, tuoi, diem) {
    this.ma = ma;
    this.hoTen = hoTen;
    this.tuoi = tuoi;
    this.diem = diem;
  }
}

const danhSachSinhVien = [
  new SinhVien("SV01", "Nguyễn Van An", 20, 8.5),
  new SinhVien("SV02", "Trần Thị Bình", 21, 4.0),
  new SinhVien("SV03", "Lê Văn Cương", 19, 6.5),
  new SinhVien("SV04", "Phạm Thị Dung", 22, 3.5),
  new SinhVien("SV05", "Hoàng Văn Em", 20, 7.0),
];

// Arrow function lọc điểm >= 5
const locSinhVienDat = (danhSach) => danhSach.filter((sv) => sv.diem >= 5);

const ketQua = locSinhVienDat(danhSachSinhVien);


console.log("=== DANH SÁCH SINH VIÊN ĐẠT YÊU CẦU (ĐIỂM >= 5) ===");
console.log(ketQua);
