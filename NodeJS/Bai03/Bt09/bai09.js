// bai09.js
const { MongoClient } = require('mongodb');

const uri            = 'mongodb://localhost:27017';
const dbName         = 'qlsinhvien';
const collectionName = 'students_test';

async function main() {
    const client = new MongoClient(uri);

    try {
        // 1) Kết nối MongoDB
        await client.connect();
        console.log(' Đã kết nối tới MongoDB thành công!');

        // 2) Chọn database và collection
        const db         = client.db(dbName);
        const collection = db.collection(collectionName);

        // 3) Dọn sạch dữ liệu cũ để tránh trùng lặp khi chạy lại
        await collection.deleteMany({});

        // 4) Thêm ít nhất 5 sinh viên mẫu
        const students = [
            { masv: 'SV001', hoten: 'Nguyễn Văn A', tuoi: 20, diem: 8.5 },
            { masv: 'SV002', hoten: 'Trần Thị B',   tuoi: 21, diem: 4.5 },
            { masv: 'SV003', hoten: 'Lê Văn C',     tuoi: 19, diem: 7.0 },
            { masv: 'SV004', hoten: 'Phạm Thị D',   tuoi: 22, diem: 3.5 },
            { masv: 'SV005', hoten: 'Hoàng Văn E',  tuoi: 20, diem: 9.0 },
            { masv: 'SV006', hoten: 'Vũ Thị F',     tuoi: 21, diem: 6.5 }
        ];

        const insertResult = await collection.insertMany(students);
        console.log(` Đã thêm ${insertResult.insertedCount} sinh viên.`);

        // 5) deleteOne() — xóa 1 sinh viên theo masv
        const delOne = await collection.deleteOne({ masv: 'SV001' });
        console.log(`  deleteOne đã xóa ${delOne.deletedCount} bản ghi (masv: SV001).`);

        // 6) deleteMany() — xóa các sinh viên có điểm dưới 5
        const delMany = await collection.deleteMany({ diem: { $lt: 5 } });
        console.log(`  deleteMany đã xóa ${delMany.deletedCount} bản ghi có diem < 5.`);

        // 7) Tổng số bản ghi đã xóa
        const totalDeleted = delOne.deletedCount + delMany.deletedCount;
        console.log(` Tổng số bản ghi đã xóa: ${totalDeleted}`);

        // 8) Hiển thị danh sách còn lại bằng find()
        const remaining = await collection.find().toArray();
        console.log(' Danh sách sinh viên còn lại:');
        console.table(remaining);

    } catch (err) {
        console.error(' Lỗi khi thực hiện:', err);
    } finally {
        // 9) Đóng kết nối
        await client.close();
    }
}

main();
