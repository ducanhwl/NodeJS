```javascript
// bai09.js
const { MongoClient } = require('mongodb');

//  Khai báo URI và tên database
const uri = 'mongodb://127.0.0.1:27017';
const dbName = 'qlsinhvien';
const collectionName = 'students_test';

//  Hàm main xử lý toàn bộ nghiệp vụ
async function main() {
  const client = new MongoClient(uri); // Tạo client Mongo
  try {
    //  Kết nối tới server MongoDB
    await client.connect();
    console.log(' Đã kết nối MongoDB thành công!');

    //  Chọn database & collection
    const db = client.db(dbName);
    const collection = db.collection(collectionName);

    //  (Tùy chọn) Xóa dữ liệu cũ để tránh trùng lặp khi chạy lại
    await collection.deleteMany({});

    //  Chuẩn bị danh sách 5 sinh viên mẫu
    const students = [
      { masv: 'SV001', hoten: 'Nguyễn Văn An',   tuoi: 20, diem: 8.5 },
      { masv: 'SV002', hoten: 'Trần Thị Bình',  tuoi: 21, diem: 4.0 },
      { masv: 'SV003', hoten: 'Lê Văn Cường',   tuoi: 19, diem: 6.5 },
      { masv: 'SV004', hoten: 'Phạm Thị Dung',  tuoi: 22, diem: 3.5 },
      { masv: 'SV005', hoten: 'Hoàng Văn Em',   tuoi: 20, diem: 9.0 }
    ];

    //  Thêm nhiều sinh viên cùng lúc bằng insertMany()
    const insertResult = await collection.insertMany(students);
    console.log(` Đã thêm ${insertResult.insertedCount} sinh viên vào collection "${collectionName}"`);

    //  Xóa MỘT sinh viên theo mã sinh viên (SV002) bằng deleteOne()
    const deleteOneResult = await collection.deleteOne({ masv: 'SV002' });
    console.log(`  deleteOne() đã xóa ${deleteOneResult.deletedCount} bản ghi (masv = SV002)`);

    //  Xóa NHIỀU sinh viên có điểm < 5 bằng deleteMany()
    const deleteManyResult = await collection.deleteMany({ diem: { $lt: 5 } });
    console.log(`  deleteMany() đã xóa ${deleteManyResult.deletedCount} bản ghi (diem < 5)`);

    //  Tổng số bản ghi đã xóa
    const totalDeleted = deleteOneResult.deletedCount + deleteManyResult.deletedCount;
    console.log(`\n TỔNG SỐ BẢN GHI ĐÃ XÓA: ${totalDeleted}`);

    //  Truy vấn danh sách sinh viên còn lại bằng find()
    const remaining = await collection.find({}).toArray();
    console.log(`\n DANH SÁCH SINH VIÊN CÒN LẠI (${remaining.length}):`);
    remaining.forEach((sv, i) => {
      console.log(`   ${i + 1}. ${sv.masv} - ${sv.hoten} - Tuổi: ${sv.tuoi} - Điểm: ${sv.diem}`);
    });

  } catch (err) {
    console.error(' Lỗi:', err);
  } finally {
    //  Đóng kết nối sau khi hoàn tất
    await client.close();
    console.log('\n Đã đóng kết nối MongoDB.');
  }
}

//  Gọi hàm main
main();
```

