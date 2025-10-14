import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import userRoutes from "./routes/userRoutes.js";

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/users", userRoutes);

// Test route
app.get("/", (req, res) => {
  res.json({ 
    message: "ScholarSync Backend API is running!",
    version: "1.0.0",
    timestamp: new Date().toISOString(),
    database: mongoose.connection.readyState === 1 ? "Connected" : "Disconnected"
  });
});

// MongoDB connection with fallback
const connectDB = async () => {
  try {
    let mongoURI = process.env.MONGO_URI;
    
    // If no MONGO_URI is provided, use local MongoDB
    if (!mongoURI) {
      mongoURI = "mongodb://localhost:27017/scholarsync";
      console.log("⚠️  No MONGO_URI found, using local MongoDB...");
    }

    console.log("🔗 Attempting to connect to MongoDB...");
    console.log(`📊 Connection string: ${mongoURI.replace(/mongodb\+srv:\/\/[^:]+:[^@]+@/, 'mongodb+srv://username:********@')}`);
    
    const conn = await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 5000,
    });
    
    console.log("✅ MongoDB connected successfully");
    console.log(`📊 Database: ${conn.connection.db.databaseName}`);
    console.log(`🏠 Host: ${conn.connection.host}`);
    
  } catch (error) {
    console.error("❌ MongoDB connection failed:");
    console.error("Error:", error.message);
    
    if (error.name === 'MongooseServerSelectionError') {
      console.log("\n💡 Troubleshooting tips:");
      console.log("1. For Local MongoDB: Make sure MongoDB is running on your system");
      console.log("   - Windows: Check MongoDB Service is running");
      console.log("   - Mac: Run 'brew services start mongodb-community'");
      console.log("   - Linux: Run 'sudo systemctl start mongod'");
      console.log("2. For MongoDB Atlas: Check your connection string and internet connection");
      console.log("3. Check if your IP is whitelisted in MongoDB Atlas");
    }
    
    process.exit(1);
  }
};

// Start server
const startServer = async () => {
  await connectDB();
  
  const PORT = process.env.PORT || 5001;
  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`🌐 Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log(`📍 API URL: http://localhost:${PORT}`);
  });
};

startServer();