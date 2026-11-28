// bai08.js
// Bài thực hành module fs - Node.js
const fs = require('fs').promises;
const path = require('path');

async function main() {
  const dataDir      = path.join(__dirname, 'data');
  const originalFile = path.join(dataDir, 'ghichu.txt');
  const renamedFile  = path.join(dataDir, 'ghichu_moi.txt');
  const tempFile     = path.join(dataDir, 'tam.txt');

  // ---------- 1. Tạo thư mục data ----------
  try {
    await fs.mkdir(dataDir, { recursive: true });
    console.log('✓ [1] Đã tạo thư mục: data/');
  } catch (err) {
    console.error('✗ [1] Lỗi tạo thư mục:', err.message);
  }

  // ---------- 2. Tạo & ghi file ghichu.txt (>=3 dòng) ----------
  const content =
    'Dòng 1: Xin chào Node.js!\n' +
    'Dòng 2: Đây là bài thực hành số 08.\n' +
    'Dòng 3: Thực hành module fs (File System).\n';
  try {
    await fs.writeFile(originalFile, content, 'utf8');
    console.log('✓ [2] Đã tạo file: data/ghichu.txt (3 dòng nội dung)');
  } catch (err) {
    console.error('✗ [2] Lỗi ghi file:', err.message);
  }

  // ---------- 3. Đổi tên ghichu.txt -> ghichu_moi.txt ----------
  try {
    await fs.rename(originalFile, renamedFile);
    console.log('✓ [3] Đã đổi tên: ghichu.txt -> ghichu_moi.txt');
  } catch (err) {
    console.error('✗ [3] Lỗi đổi tên:', err.message);
  }

  // ---------- 4. Đọc & hiển thị nội dung sau khi đổi tên ----------
  try {
    const data = await fs.readFile(renamedFile, 'utf8');
    console.log('✓ [4] Nội dung file data/ghichu_moi.txt:');
    console.log('---------------------------------------');
    console.log(data.trim());
    console.log('---------------------------------------');
  } catch (err) {
    console.error('✗ [4] Lỗi đọc file:', err.message);
  }

  // ---------- 5. Tạo file tam.txt ----------
  try {
    await fs.writeFile(tempFile, 'File tạm, sẽ bị xóa.\n', 'utf8');
    console.log('✓ [5] Đã tạo file: data/tam.txt');
  } catch (err) {
    console.error('✗ [5] Lỗi tạo tam.txt:', err.message);
  }

  // ---------- 6. Xóa file tam.txt ----------
  try {
    await fs.unlink(tempFile);
    console.log('✓ [6] Đã xóa file: data/tam.txt');
  } catch (err) {
    console.error('✗ [6] Lỗi xóa file:', err.message);
  }

  console.log('\n=== HOÀN THÀNH TẤT CẢ THAO TÁC ===');
}

main().catch(err => console.error('Lỗi không mong muốn:', err));