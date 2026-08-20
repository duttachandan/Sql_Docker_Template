import express from "express";
import helmet from "helmet";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB, sequelize } from "./config/db";
import userRoutes from "./routes/userRoutes";
import homeRoutes from "./routes/homeRoutes";
dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;
app.use(helmet());
app.use(
    cors({
        origin: "*",
        methods: ["GET", "POST", "PUT", "DELETE"],
        allowedHeaders: ["Content-Type", "Authorization"],
    })
);
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// Health Check / Home Route
app.get("/", (req, res) => {
    res.json({ message: "Server is running smoothly with MySQL and Sequelize." });
});

app.use("/api/home", homeRoutes);

// CRUD API Routes for User
app.use("/api/users", userRoutes);

// Initialize Database connection and start server
const startServer = async () => {
    try {
        await connectDB();
        await sequelize.sync({ alter: true });
        console.log("✅ Models synchronized with database.");
        app.listen(PORT, () => {
            console.log(`🚀 Server started on port ${PORT}`);
        });
    } catch (error) {
        console.error("❌ Failed to start server:", error);
    }
};

startServer();



