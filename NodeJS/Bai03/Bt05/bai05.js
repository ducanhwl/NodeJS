// bai05.js
// Kết nối MongoDB, thao tác trên collection "students" của Bài 4
const { MongoClient } = require('mongodb');

const uri        = 'mongodb://127.0.0.1:27017';
const dbName     = 'qlsv';
const collectionName = 'students';

async function main() {
  const client = new MongoClient(uri);
  try {
    await client.connect();
    console.log('✅ Kết nối MongoDB thành công!');

    const db       = client.db(dbName);
    const students = db.collection(collectionName);

    // ---------------------------------------------------------------
    // 1. Tìm sinh viên có diem >= 7 bằng find() và $gte
    //    + sắp xếp giảm dần bằng sort({ diem: -1 })
    // ---------------------------------------------------------------
    const filter = { diem: { $gte: 7 } };

    console.log('\n📋 DANH SÁCH SINH VIÊN CÓ ĐIỂM >= 7 (giảm dần theo điểm):');
    const listFiltered = await students
      .find(filter)
      .sort({ diem: -1 })
      .toArray();

    if (listFiltered.length === 0) {
      console.log('⚠️  Không có sinh viên nào có điểm >= 7');
    } else {
      console.table(
        listFiltered.map(sv => ({
          masv : sv.masv,
          hoten: sv.hoten,
          diem : sv.diem,
        }))
      );
    }

    // ---------------------------------------------------------------
    // 2. Cập nhật điểm của một sinh viên theo masv bằng updateOne + $set
    // ---------------------------------------------------------------
    const masvCanCapNhat = 'SV001';
    const diemMoi        = 9.5;

    console.log(`\n🔄 Cập nhật điểm cho sinh viên "${masvCanCapNhat}" thành ${diemMoi}...`);

    const updateResult = await students.updateOne(
      { masv: masvCanCapNhat },
      { $set: { diem: diemMoi } }
    );

    if (updateResult.matchedCount === 0) {
      console.log(`❌ Không tìm thấy sinh viên có masv = ${masvCanCapNhat}`);
    } else {
      console.log(
        `✅ Cập nhật thành công! matchedCount=${updateResult.matchedCount}, ` +
        `modifiedCount=${updateResult.modifiedCount}`
      );
    }

    // ---------------------------------------------------------------
    // 3. Hiển thị lại thông tin sau cập nhật để kiểm tra
    // ---------------------------------------------------------------
    console.log(`\n📌 THÔNG TIN SINH VIÊN "${masvCanCapNhat}" SAU CẬP NHẬT:`);
    const svSauCapNhat = await students.findOne({ masv: masvCanCapNhat });
    console.log(svSauCapNhat);

    console.log('\n📋 DANH SÁCH SINH VIÊN CÓ ĐIỂM >= 7 SAU CẬP NHẬT:');
    const listAfter = await students
      .find(filter)
      .sort({ diem: -1 })
      .toArray();

    console.table(
      listAfter.map(sv => ({
        masv : sv.masv,
        hoten: sv.hoten,
        diem : sv.diem,
      }))
    );

  } catch (err) {
    console.error('❌ Lỗi:', err);
  } finally {
    await client.close();
    console.log('\n🔌 Đã đóng kết nối MongoDB');
  }
}

main();