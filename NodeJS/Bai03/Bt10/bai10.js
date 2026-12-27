// bai10.js
// BT10: Aggregate + $lookup giữa students_join và departments

const { MongoClient } = require("mongodb");

// Có thể truyền URI qua biến môi trường, mặc định dùng MongoDB local
const URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017";
const DB_NAME = process.env.MONGODB_DB || "bai10_db";

async function main() {
  const client = new MongoClient(URI);

  try {
    await client.connect();
    const db = client.db(DB_NAME);

    const departments = db.collection("departments");
    const students = db.collection("students_join");

    // Xóa dữ liệu cũ để chạy lại nhiều lần không bị trùng
    await departments.drop().catch(() => {});
    await students.drop().catch(() => {});

    // 1. Tạo collection departments: ít nhất 2 khoa
    await departments.insertMany([
      {
        makhoa: "CNTT",
        tenkhoa: "Khoa Công nghệ thông tin"
      },
      {
        makhoa: "DTVT",
        tenkhoa: "Khoa Điện tử Viễn thông"
      },
      {
        makhoa: "QTKD",
        tenkhoa: "Khoa Quản trị Kinh doanh"
      }
    ]);

    // 2. Tạo collection students_join: ít nhất 4 sinh viên
    await students.insertMany([
      {
        masv: "SV001",
        hoten: "Nguyễn Văn An",
        makhoa: "CNTT"
      },
      {
        masv: "SV002",
        hoten: "Trần Thị Bình",
        makhoa: "DTVT"
      },
      {
        masv: "SV003",
        hoten: "Lê Văn Cường",
        makhoa: "CNTT"
      },
      {
        masv: "SV004",
        hoten: "Phạm Thị Dung",
        makhoa: "QTKD"
      },
      {
        masv: "SV005",
        hoten: "Hoàng Văn Em",
        makhoa: "DTVT"
      }
    ]);

    // 3. Aggregate + $lookup để lấy tên khoa tương ứng
    const ketQua = await students
      .aggregate([
        {
          $lookup: {
            from: "departments",
            localField: "makhoa",
            foreignField: "makhoa",
            as: "khoa"
          }
        },
        {
          // $lookup trả về mảng, dùng $unwind để lấy object khoa
          $unwind: {
            path: "$khoa",
            preserveNullAndEmptyArrays: true
          }
        },
        {
          // Chỉ hiển thị các trường cần thiết, gồm cả makhoa và tenkhoa
          $project: {
            _id: 0,
            masv: 1,
            hoten: 1,
            makhoa: 1,
            tenkhoa: "$khoa.tenkhoa"
          }
        },
        {
          $sort: { masv: 1 }
        }
      ])
      .toArray();

    // 4. Hiển thị kết quả cuối cùng
    console.log("===== DANH SÁCH SINH VIÊN KÈM TÊN KHOA =====");
    console.table(ketQua);

    if (ketQua.length === 0) {
      console.log("Không có dữ liệu sinh viên.");
    }
  } finally {
    await client.close();
  }
}

main().catch((err) => {
  console.error("Lỗi khi chạy chương trình:", err);
  process.exit(1);
});