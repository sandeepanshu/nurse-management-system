import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import nurseRoutes from "./routes/nurseRoutes.js";
import { getConnection } from "./db.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Test DB connection on startup
(async () => {
  let conn;
  try {
    conn = await getConnection();
    console.log("✅ MySQL connected successfully!");
  } catch (err) {
    console.error("❌ MySQL connection failed:", err.message);
  } finally {
    if (conn) conn.release(); // release instead of end()
  }
})();

// ✅ Routes
app.use("/api/nurses", nurseRoutes);


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
