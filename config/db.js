import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });
    
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    console.log(`📊 Database: ${conn.connection.db.databaseName}`);
    
    return conn;
  } catch (error) {
    console.error("❌ MongoDB connection error:", error.message);
    console.error("💡 Please check your MongoDB Atlas connection string in .env file");
    process.exit(1);
  }
};

export default connectDB;