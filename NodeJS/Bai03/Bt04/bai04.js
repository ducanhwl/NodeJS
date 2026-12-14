// bai04.js
// Kết nối MongoDB, thêm sinh viên vào collection students, hiển thị danh sách

const { MongoClient } = require('mongodb');

// Chuỗi kết nối MongoDB chạy trên máy local
const uri = 'mongodb://localhost:27017';
const client = new MongoClient(uri);

async function main() {
    try {
        // 1. Kết nối tới MongoDB
        await client.connect();
        console.log(' Đã kết nối MongoDB thành công!');

        // 2. Chọn database qlsinhvien và collection students
        const db = client.db('qlsinhvien');
        const students = db.collection('students');

        // 3. Thêm ít nhất 3 sinh viên bằng insertMany()
        const danhSachSV = [
            { masv: 'SV001', hoten: 'Nguyễn Văn An',  tuoi: 20, diem: 8.5 },
            { masv: 'SV002', hoten: 'Trần Thị Bình',  tuoi: 21, diem: 7.8 },
            { masv: 'SV003', hoten: 'Lê Hoàng Cường', tuoi: 22, diem: 9.2 },
            { masv: 'SV004', hoten: 'Phạm Minh Duy',  tuoi: 19, diem: 6.9 }
        ];

        const ketQua = await students.insertMany(danhSachSV);
        console.log(` Đã thêm ${ketQua.insertedCount} sinh viên vào collection students.`);

        // 4. Sử dụng find() hiển thị danh sách sinh viên
        console.log('\n DANH SÁCH SINH VIÊN TRONG DATABASE:');
        console.log('-------------------------------------------------');
        const ds = await students.find({}).toArray();
        ds.forEach((sv, i) => {
            console.log(
                `${i + 1}. Mã SV: ${sv.masv} | Họ tên: ${sv.hoten} | Tuổi: ${sv.tuoi} | Điểm: ${sv.diem}`
            );
        });
        console.log('-------------------------------------------------');
        console.log(`Tổng cộng: ${ds.length} sinh viên.`);

    } catch (err) {
        console.error('Lỗi:', err);
    } finally {
        // 5. Đóng kết nối sau khi hoàn thành
        await client.close();
        console.log('Đã đóng kết nối MongoDB.');
    }
}

main();
