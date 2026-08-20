"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const helmet_1 = __importDefault(require("helmet"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const db_1 = require("./config/db");
const userRoutes_1 = __importDefault(require("./routes/userRoutes"));
const homeRoutes_1 = __importDefault(require("./routes/homeRoutes"));
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 3000;
app.use((0, helmet_1.default)());
app.use((0, cors_1.default)({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
}));
app.use(express_1.default.json({ limit: "10mb" }));
app.use(express_1.default.urlencoded({ extended: true }));
// Health Check / Home Route
app.get("/", (req, res) => {
    res.json({ message: "Server is running smoothly with MySQL and Sequelize." });
});
app.use("/api/home", homeRoutes_1.default);
// CRUD API Routes for User
app.use("/api/users", userRoutes_1.default);
// Initialize Database connection and start server
const startServer = async () => {
    try {
        await (0, db_1.connectDB)();
        await db_1.sequelize.sync({ alter: true });
        console.log("✅ Models synchronized with database.");
        app.listen(PORT, () => {
            console.log(`🚀 Server started on port ${PORT}`);
        });
    }
    catch (error) {
        console.error("❌ Failed to start server:", error);
    }
};
startServer();
