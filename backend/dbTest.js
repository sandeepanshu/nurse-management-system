import { getConnection } from "./db.js";

(async () => {
  try {
    const conn = await getConnection();
    console.log("✅ MySQL connected successfully!");
    const [rows] = await conn.query("SELECT NOW() AS now");
    console.log("🕒 Current DB time:", rows[0].now);
    await conn.end();
  } catch (err) {
    console.error("❌ MySQL connection failed:", err.message);
  }
})();
