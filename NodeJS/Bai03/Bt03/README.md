## Mô tả

File bai03.js minh họa cách sử dụng module fs (File System) có sẵn của Node.js
để tạo và ghi nội dung vào một file văn bản. Chương trình tạo file thongtin.txt
chứa thông tin họ tên và mã sinh viên.

File README này được lưu dưới dạng văn bản UTF-8 thuần (plain text),
có thể mở bằng bất kỳ trình soạn thảo nào hỗ trợ UTF-8 (VS Code, Notepad++,
Sublime Text...) mà không bị lỗi font tiếng Việt.

==================================================
GIẢI THÍCH  CHI TIẾT TỪNG DÒNG LỆNH
==================================================

1. KHAI BÁO VÀ IMPORT MODULE

   const fs = require("fs");
   const path = require("path");

   - require("fs")   : Import module fs (File System) - module lõi của Node.js,
                       cung cấp các hàm đọc/ghi/xóa file và thư mục.
   - require("path") : Import module path - module lõi dùng để xử lý đường dẫn
                       file/thư mục an toàn trên nhiều hệ điều hành
                       (Windows dùng "\", Linux/macOS dùng "/").

2. XÁC ĐỊNH ĐƯỜNG DẪN FILE

   const FILE_PATH = path.join(__dirname, "thongtin.txt");

   - __dirname : Biến toàn cục trong Node.js, trả về đường dẫn tuyệt đối
                 của thư mục chứa file đang chạy (thư mục chứa bai03.js).
   - path.join(__dirname, "thongtin.txt") : Ghép thư mục hiện tại với tên file
                 thongtin.txt để tạo đường dẫn đầy đủ.
                 Ví dụ Windows  : C:\Users\Admin\bai03\thongtin.txt
                 Ví dụ Linux/Mac: /home/user/bai03/thongtin.txt
   - Dùng path.join thay vì nối chuỗi giúp code tương thích đa nền tảng,
     tự động chọn dấu phân cách phù hợp.

3. KHAI BÁO DỮ LIỆU CẦN GHI

   const HO_TEN = "Nguyễn Văn An";
   const MA_SV  = "SV01";
   const TEN_LOP = "CĐCNTT 18B";

   - Ba hằng số lưu thông tin sinh viên: họ tên, mã sinh viên, tên lớp.
   - TEN_LOP được khai báo nhưng chưa dùng trong phần ghi file bên dưới
     (có thể dùng cho bài tập mở rộng sau này).

4. IN TIÊU ĐỀ RA CONSOLE

   console.log("=== TẠO FILE thongtin.txt ===");

   - In dòng tiêu đề để người dùng biết chương trình đang bắt đầu công việc gì.
   - console.log() là hàm in ra màn hình console (terminal).

5. CHUẨN BỊ NỘI DUNG CẦN GHI

   const noiDungBanDau = `Họ tên: ${HO_TEN}\nMã sinh viên: ${MA_SV}\n`;

   - Dùng template literal (chuỗi trong dấu backtick) để nội suy biến
     bằng cú pháp ${tenBien}.
   - \n là ký tự xuống dòng (newline).
   - Kết quả chuỗi sẽ là:
         Họ tên: Nguyễn Văn An
         Mã sinh viên: SV01
     (kèm ký tự xuống dòng ở cuối).

6. GHI FILE ĐỒNG BỘ

   fs.writeFileSync(FILE_PATH, noiDungBanDau, "utf8");

   - fs.writeFileSync(file, data, encoding): Hàm ghi file đồng bộ (synchronous).
       Tham số 1 - FILE_PATH       : đường dẫn file cần ghi.
       Tham số 2 - noiDungBanDau   : nội dung chuỗi cần ghi vào file.
       Tham số 3 - "utf8"          : bảng mã ký tự, đảm bảo tiếng Việt có dấu
                                     được lưu đúng.
   - Đặc điểm của hàm Sync: chương trình sẽ dừng lại chờ ghi xong mới chạy tiếp.
     Phù hợp cho script nhỏ, nhưng không nên dùng trong server xử lý nhiều
     request vì sẽ chặn (block) luồng chính.
   - Nếu file thongtin.txt chưa tồn tại thì Node.js tự tạo mới.
     Nếu đã tồn tại thì nội dung cũ bị ghi đè hoàn toàn.

7. THÔNG BÁO KẾT QUẢ

   console.log(" Đã tạo file thành công!");
   console.log("Nội dung ban đầu:");
   console.log("----------------------------------------");
   console.log(noiDungBanDau);
   console.log("--------------------------");

   - In thông báo tạo file thành công.
   - In lại nội dung vừa ghi để người dùng kiểm tra trực tiếp trên terminal.
   - Các dòng "---" dùng làm đường kẻ phân cách cho dễ đọc.

==================================================
TÓM TẮT LUỒNG HOẠT ĐỘNG
==================================================

   1. Import module fs và path.
   2. Xác định đường dẫn tuyệt đối tới thongtin.txt (cùng thư mục với script).
   3. Khai báo thông tin sinh viên.
   4. Tạo chuỗi nội dung với template literal + ký tự xuống dòng.
   5. Ghi chuỗi vào file bằng fs.writeFileSync với encoding utf8.
   6. In thông báo và nội dung ra console.

==================================================
CÁCH CHẠY
==================================================

   Mở terminal tại thư mục chứa file và chạy:

       node bai03.js

   Sau khi chạy, kiểm tra file thongtin.txt trong cùng thư mục.
