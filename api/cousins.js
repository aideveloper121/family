import { Pool } from "pg";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

export default async function handler(req, res) {
  if (req.method === "GET") {
    const result = await pool.query("SELECT * FROM cousins ORDER BY id DESC");
    res.status(200).json(result.rows);
  }

  if (req.method === "POST") {
    const { fullName, fatherName, gender, dob, maritalStatus } = req.body;
    const result = await pool.query(
      "INSERT INTO cousins (fullName, fatherName, gender, dob, maritalStatus) VALUES ($1,$2,$3,$4,$5) RETURNING *",
      [fullName, fatherName, gender, dob, maritalStatus]
    );
    res.status(200).json(result.rows[0]);
  }
}

