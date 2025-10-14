import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import userRoutes from "./routes/userRoutes.js";

// Load environment variables
dotenv.config();

const app = express();

// CORS configuration - IMPORTANT!
app.use(cors({
    origin: "*", // Allow all origins for testing
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
    allowedHeaders: ["Content-Type", "Authorization"]
}));

// Body parsing middleware
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// Log all requests
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
    console.log("Headers:", req.headers);
    console.log("Body:", req.body);
    next();
});

// Routes
app.use("/api/users", userRoutes);

// Test route
app.get("/", (req, res) => {
    res.json({ 
        success: true,
        message: "ScholarSync Backend API is running!",
        version: "1.0.0",
        timestamp: new Date().toISOString()
    });
});

// Health check
app.get("/api/health", (req, res) => {
    res.json({ 
        success: true,
        status: "OK", 
        database: mongoose.connection.readyState === 1 ? "Connected" : "Disconnected",
        timestamp: new Date().toISOString()
    });
});

// Test registration endpoint
app.post("/api/test-register", async (req, res) => {
    try {
        console.log("Test registration received:", req.body);
        res.json({
            success: true,
            message: "Test endpoint working!",
            receivedData: req.body
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// MongoDB connection
const connectDB = async () => {
    try {
        // Use a fallback MongoDB URI for testing
        const mongoURI = process.env.MONGO_URI || "mongodb://localhost:27017/scholarsync";
        
        console.log("🔗 Attempting to connect to MongoDB...");
        
        await mongoose.connect(mongoURI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
            serverSelectionTimeoutMS: 30000,
        });
        
        console.log("✅ MongoDB connected successfully");
        
    } catch (error) {
        console.error("❌ MongoDB connection failed:", error.message);
        console.log("⚠️  Starting server without database connection...");
    }
};

// Start server
const startServer = async () => {
    await connectDB();
    
    const PORT = process.env.PORT || 5001;
    app.listen(PORT, () => {
        console.log(`🚀 Server running on port ${PORT}`);
        console.log(`📍 API URL: http://localhost:${PORT}`);
        console.log(`🌐 Environment: ${process.env.NODE_ENV || 'development'}`);
    });
};

// Error handling
process.on('unhandledRejection', (err) => {
    console.log('❌ Unhandled Rejection:', err);
});

process.on('uncaughtException', (err) => {
    console.log('❌ Uncaught Exception:', err);
});

startServer();