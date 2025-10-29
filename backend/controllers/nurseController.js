import { getConnection } from "../db.js";

export const getNurses = async (req, res) => {
  let conn;
  try {
    conn = await getConnection();
    const [rows] = await conn.execute("SELECT * FROM nurses ORDER BY id ASC");
    res.json(rows);
  } catch (err) {
    console.error("Error fetching nurses:", err);
    res.status(500).json({ error: err.message });
  } finally {
    if (conn) conn.release();
  }
};

export const addNurse = async (req, res) => {
  let conn;
  try {
    const { name, license_number, dob, age } = req.body;
    conn = await getConnection();
    const [result] = await conn.execute(
      "INSERT INTO nurses (name, license_number, dob, age) VALUES (?, ?, ?, ?)",
      [name, license_number, dob, age]
    );
    res.json({ id: result.insertId, name, license_number, dob, age });
  } catch (err) {
    console.error("Error adding nurse:", err);
    res.status(500).json({ error: err.message });
  } finally {
    if (conn) conn.release();
  }
};

export const updateNurse = async (req, res) => {
  let conn;
  try {
    const { id } = req.params;
    const { name, license_number, dob, age } = req.body;
    conn = await getConnection();
    await conn.execute(
      "UPDATE nurses SET name=?, license_number=?, dob=?, age=? WHERE id=?",
      [name, license_number, dob, age, id]
    );
    res.json({ success: true });
  } catch (err) {
    console.error("Error updating nurse:", err);
    res.status(500).json({ error: err.message });
  } finally {
    if (conn) conn.release();
  }
};

export const deleteNurse = async (req, res) => {
  let conn;
  try {
    const { id } = req.params;
    conn = await getConnection();
    await conn.execute("DELETE FROM nurses WHERE id=?", [id]);
    res.json({ success: true });
  } catch (err) {
    console.error("Error deleting nurse:", err);
    res.status(500).json({ error: err.message });
  } finally {
    if (conn) conn.release();
  }
};
