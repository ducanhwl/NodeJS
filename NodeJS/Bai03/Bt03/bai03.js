

// bai03.js - Làm việc với module fs
const fs = require("fs");
const path = require("path");

// Đường dẫn file (cùng thư mục với bai03.js)
const FILE_PATH = path.join(__dirname, "thongtin.txt");

const HO_TEN = "Nguyễn Văn An";
const MA_SV = "SV01";
const TEN_LOP = "CĐCNTT 18B";

// ==================================================
// Tạo file thongtin.txt với họ tên + mã SV
// ==================================================
console.log("=== TẠO FILE thongtin.txt ===");
const noiDungBanDau = `Họ tên: ${HO_TEN}\nMã sinh viên: ${MA_SV}\n`;
fs.writeFileSync(FILE_PATH, noiDungBanDau, "utf8");
console.log(" Đã tạo file thành công!");
console.log("Nội dung ban đầu:");
console.log("----------------------------------------");
console.log(noiDungBanDau);
console.log("----------------------------------------\n");

// ==================================================
// Đọc và hiển thị nội dung file
// ==================================================
console.log("=== ĐỌC FILE thongtin.txt ===");
const noiDungDoc = fs.readFileSync(FILE_PATH, "utf8");
console.log("Nội dung file:");
console.log("----------------------------------------");
console.log(noiDungDoc);
console.log("----------------------------------------\n");

// ==================================================
// Ghi nối thêm tên lớp vào cuối file
// ==================================================
console.log("=== GHI NỐI (append) TÊN LỚP ===");
const noiDungThem = `Lớp: ${TEN_LOP}\n`;

// Dùng appendFile (async) với callback
fs.appendFile(FILE_PATH, noiDungThem, "utf8", (err) => {
  if (err) {
    console.error(" Lỗi khi ghi file:", err);
    return;
  }
  console.log(" Đã ghi nối thành công!");
  console.log("Nội dung thêm vào:", noiDungThem.trim());
  console.log("----------------------------------------\n");

  // ==================================================
  // Đọc lại file để chứng minh đã cập nhật
  // ==================================================
  console.log("=== ĐỌC LẠI FILE SAU KHI CẬP NHẬT ===");
  const noiDungSauCapNhat = fs.readFileSync(FILE_PATH, "utf8");
  console.log("Nội dung sau khi cập nhật:");
  console.log("----------------------------------------");
  console.log(noiDungSauCapNhat);
  console.log("----------------------------------------");
  console.log(" Hoàn tất! Nội dung đã được cập nhật đầy đủ.");
});

