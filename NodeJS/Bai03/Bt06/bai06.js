// xulyDiem.js
// Module xử lý điểm: tính ĐTB và xếp loại học tập

/**
 * Tính điểm trung bình của 3 môn
 * @param {number} d1 Điểm môn 1
 * @param {number} d2 Điểm môn 2
 * @param {number} d3 Điểm môn 3
 * @returns {number} Điểm trung bình
 */
function tinhDiemTrungBinh(d1, d2, d3) {
    return (d1 + d2 + d3) / 3;
}

/**
 * Xếp loại học tập dựa trên điểm trung bình
 * @param {number} dtb Điểm trung bình
 * @returns {string} Xếp loại: Giỏi | Khá | Trung bình | Yếu
 */
function xepLoai(dtb) {
    if (dtb >= 8)      return 'Giỏi';
    if (dtb >= 6.5)    return 'Khá';
    if (dtb >= 5)      return 'Trung bình';
    return 'Yếu';
}

// Xuất các hàm ra ngoài để file khác require()
module.exports = {
    tinhDiemTrungBinh,
    xepLoai
};