const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
      console.error('❌ MONGODB_URI chưa được khai báo!');
      process.exit(1);
    }

    // Log an toàn – ẩn password
    const safeUri = uri.replace(/\/\/[^@]+@/, '//***:***@');
    console.log(`🔗 Đang kết nối: ${safeUri}`);

    const conn = await mongoose.connect(uri);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB connection error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
