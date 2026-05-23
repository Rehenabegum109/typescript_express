import { pool } from "../../db";


// CREATE USER
export const createUserDB = async (
  name: string,
  email: string,
  hashedPassword: string,
  role: string = "contributor"
) => {
  const result = await pool.query(
    `INSERT INTO users (name, email, password, role)
     VALUES ($1, $2, $3, $4)
     RETURNING id, name, email, role, created_at`,
    [name, email, hashedPassword, role]
  );

  return result.rows[0];
};

// GET USER BY EMAIL
export const getUserByEmailDB = async (email: string) => {
  const result = await pool.query(
    `SELECT * FROM users WHERE email = $1`,
    [email]
  );

  return result.rows[0];
};