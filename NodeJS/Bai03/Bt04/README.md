    KẾT NỐI MONGODB VÀ THAO TÁC VỚI COLLECTION STUDENTS
1. GIỚI THIỆU
================================================================================

File bai04.js là bài thực hành minh họa cách sử dụng Node.js kết hợp với
thư viện chính thức "mongodb" để:

  - Kết nối tới MongoDB chạy trên máy local.
  - Chọn database và collection cần thao tác.
  - Thêm nhiều bản ghi (document) vào collection bằng insertMany().
  - Truy vấn và hiển thị toàn bộ dữ liệu bằng find().
  - Đóng kết nối đúng cách sau khi hoàn thành.


2. YÊU CẦU MÔI TRƯỜNG
================================================================================

  - Node.js đã được cài đặt (khuyến nghị phiên bản 18 trở lên).
  - MongoDB Server đang chạy tại địa chỉ: mongodb://localhost:27017
  - Đã cài đặt thư viện mongodb trong project:

        npm init -y
        npm install mongodb

  - File mã nguồn: bai04.js


3. TỔNG QUAN CHƯƠNG TRÌNH
================================================================================

Chương trình gồm các bước tuần tự sau:

  Bước 1 : Khai báo thư viện và chuỗi kết nối.
  Bước 2 : Khởi tạo đối tượng MongoClient.
  Bước 3 : Định nghĩa hàm main() bất đồng bộ (async).
  Bước 4 : Bên trong main():
             - Kết nối tới MongoDB.
             - Chọn database qlsinhvien và collection students.
             - Chèn danh sách sinh viên bằng insertMany().
             - Truy vấn và in danh sách sinh viên bằng find().
  Bước 5 : Khối catch xử lý lỗi phát sinh.
  Bước 6 : Khối finally đảm bảo đóng kết nối.
  Bước 7 : Gọi hàm main() để chạy chương trình.


4. GIẢI THÍCH CHI TIẾT TỪNG PHẦN MÃ NGUỒN
================================================================================

--------------------------------------------------------------------------------
4.1. Khai báo và khởi tạo kết nối
--------------------------------------------------------------------------------

    const { MongoClient } = require('mongodb');

  -> Dòng này nạp module "mongodb" và trích xuất class MongoClient.
  -> MongoClient là đối tượng chính dùng để tạo kết nối tới MongoDB Server.

    const uri = 'mongodb://localhost:27017';

  -> Khai báo chuỗi kết nối (URI) trỏ tới MongoDB đang chạy trên máy cục bộ.
  -> Cổng mặc định của MongoDB là 27017.

    const client = new MongoClient(uri);

  -> Tạo một đối tượng client từ URI.
  -> Lưu ý: ở bước này client chưa thực sự mở kết nối, chỉ khởi tạo cấu hình.

--------------------------------------------------------------------------------
4.2. Hàm main - xử lý bất đồng bộ
--------------------------------------------------------------------------------

    async function main() {

  -> Khai báo hàm main dạng async (bất đồng bộ).
  -> Cho phép sử dụng await bên trong để chờ các thao tác I/O (kết nối,
     truy vấn) hoàn tất trước khi chạy tiếp.

    try {

  -> Bắt đầu khối try để bao toàn bộ logic có thể xảy ra lỗi
     (kết nối mạng, truy vấn sai, ...).

--------------------------------------------------------------------------------
4.3. Kết nối tới MongoDB
--------------------------------------------------------------------------------

    await client.connect();
    console.log(' Đã kết nối MongoDB thành công!');

  -> client.connect() mở kết nối thực sự tới server.
  -> await đảm bảo chương trình dừng chờ đến khi kết nối hoàn tất.
  -> Nếu thất bại, một ngoại lệ sẽ được ném ra và chuyển xuống khối catch.
  -> console.log(...) in thông báo xác nhận kết nối thành công.

--------------------------------------------------------------------------------
4.4. Chọn database và collection
--------------------------------------------------------------------------------

    const db = client.db('qlsinhvien');
    const students = db.collection('students');

  -> client.db('qlsinhvien')   : lấy tham chiếu tới database qlsinhvien.
  -> Nếu database chưa tồn tại, MongoDB sẽ tự động tạo khi có dữ liệu được ghi.
  -> db.collection('students') : lấy tham chiếu tới collection students.

--------------------------------------------------------------------------------
4.5. Chuẩn bị dữ liệu và chèn hàng loạt
--------------------------------------------------------------------------------

    const danhSachSV = [
        { masv: 'SV001', hoten: 'Nguyễn Văn An',  tuoi: 20, diem: 8.5 },
        { masv: 'SV002', hoten: 'Trần Thị Bình',  tuoi: 21, diem: 7.8 },
        { masv: 'SV003', hoten: 'Lê Hoàng Cường', tuoi: 22, diem: 9.2 },
        { masv: 'SV004', hoten: 'Phạm Minh Duy',  tuoi: 19, diem: 6.9 }
    ];

  -> Khai báo mảng gồm 4 đối tượng sinh viên.
  -> Mỗi đối tượng là một document sẽ được lưu vào collection.
  -> Các trường gồm:
        masv  : mã sinh viên
        hoten : họ tên
        tuoi  : tuổi
        diem  : điểm trung bình
  -> Nếu không chỉ định _id, MongoDB sẽ tự sinh ObjectId cho mỗi document.

    const ketQua = await students.insertMany(danhSachSV);

  -> insertMany() chèn toàn bộ mảng document vào collection trong một lần
     gọi (hiệu quả hơn insert từng cái).
  -> Kết quả trả về (ketQua) là một object chứa thông tin như:
        insertedCount : số document đã chèn thành công.
        insertedIds   : danh sách _id của các document vừa chèn.

    console.log(` Đã thêm ${ketQua.insertedCount} sinh viên vào collection students.`);

  -> In ra số lượng sinh viên vừa chèn thành công.

  GHI CHÚ:
  Nếu chạy lại chương trình nhiều lần, dữ liệu sẽ bị trùng vì chương trình
  không kiểm tra masv đã tồn tại hay chưa. Để tránh trùng lặp, cần tạo
  unique index cho masv hoặc xóa collection trước khi chèn.

--------------------------------------------------------------------------------
4.6. Truy vấn và hiển thị dữ liệu
--------------------------------------------------------------------------------

    console.log('\n DANH SÁCH SINH VIÊN TRONG DATABASE:');
    console.log('-------------------------------------------------');

  -> In tiêu đề và đường kẻ phân cách để dễ đọc kết quả.

    const ds = await students.find({}).toArray();

  -> students.find({}) : truy vấn tất cả document trong collection
                         (điều kiện rỗng nghĩa là không lọc).
  -> find() trả về một Cursor (con trỏ), chưa phải mảng.
  -> .toArray() chuyển toàn bộ cursor thành mảng JavaScript để dễ xử lý.
  -> await đảm bảo chờ truy vấn hoàn tất.

    ds.forEach((sv, i) => {
        console.log(
            `${i + 1}. Mã SV: ${sv.masv} | Họ tên: ${sv.hoten} | Tuổi: ${sv.tuoi} | Điểm: ${sv.diem}`
        );
    });

  -> Duyệt mảng ds bằng forEach.
  -> sv là từng document sinh viên.
  -> i là chỉ số (bắt đầu từ 0 nên cần i + 1 để đánh số thứ tự từ 1).
  -> In thông tin từng sinh viên theo định dạng:
     STT, mã SV, họ tên, tuổi, điểm.

    console.log('-------------------------------------------------');
    console.log(`Tổng cộng: ${ds.length} sinh viên.`);

  -> In đường kẻ và tổng số sinh viên có trong collection.

--------------------------------------------------------------------------------
4.7. Xử lý lỗi và đóng kết nối
--------------------------------------------------------------------------------

    } catch (err) {
        console.error('Lỗi:', err);
    } finally {

  -> Khối catch   : bắt mọi ngoại lệ phát sinh trong try và in ra console
                    để dễ debug.
  -> Khối finally : luôn được thực thi bất kể try thành công hay thất bại.

    await client.close();
    console.log('Đã đóng kết nối MongoDB.');
    }
    }

  -> client.close() đóng kết nối tới MongoDB, giải phóng tài nguyên.
  -> Việc đóng kết nối nằm trong finally đảm bảo luôn được gọi dù chương
     trình có gặp lỗi.
  -> await đảm bảo chương trình chờ đóng kết nối hoàn tất.

--------------------------------------------------------------------------------
4.8. Gọi hàm main
--------------------------------------------------------------------------------

    main();

  -> Thực thi hàm main() để chương trình bắt đầu chạy.
  -> Vì main là async nên nó trả về một Promise; nếu muốn xử lý lỗi toàn cục
     có thể dùng: main().catch(console.error);


5. KẾT QUẢ CHẠY MẪU
================================================================================

Khi chạy lệnh "node bai04.js", màn hình sẽ hiển thị dạng:

     Đã kết nối MongoDB thành công!
     Đã thêm 4 sinh viên vào collection students.

     DANH SÁCH SINH VIÊN TRONG DATABASE:
    -------------------------------------------------
    1. Mã SV: SV001 | Họ tên: Nguyễn Văn An | Tuổi: 20 | Điểm: 8.5
    2. Mã SV: SV002 | Họ tên: Trần Thị Bình | Tuổi: 21 | Điểm: 7.8
    3. Mã SV: SV003 | Họ tên: Lê Hoàng Cường | Tuổi: 22 | Điểm: 9.2
    4. Mã SV: SV004 | Họ tên: Phạm Minh Duy | Tuổi: 19 | Điểm: 6.9
    -------------------------------------------------
    Tổng cộng: 4 sinh viên.
    Đã đóng kết nối MongoDB.
