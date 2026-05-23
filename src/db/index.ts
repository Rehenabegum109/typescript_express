import { Pool } from "pg";
import config from "../config/config";


export const pool = new Pool({
  connectionString: config.connection_string,
});

// create table
export const initDB = async () => {
  try {
       await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        password TEXT NOT NULL,
        role VARCHAR(20) DEFAULT 'contributor',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
      // ISSUES TABLE
    await pool.query(`
      CREATE TABLE IF NOT EXISTS issues (
        id SERIAL PRIMARY KEY,
        title VARCHAR(150) NOT NULL,
        description TEXT NOT NULL,
        type VARCHAR(20) CHECK (type IN ('bug', 'feature_request')),
        status VARCHAR(20) DEFAULT 'open',
        reporter_id INT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    
    console.log("Database connected successfully ");
  }
   catch (error) {
    console.log("Database Error:", error);
  }
};

//   id SERIAL PRIMARY KEY,
//   title VARCHAR(150) NOT NULL,
//   description TEXT NOT NULL,
//   type VARCHAR(30) NOT NULL,
//   status VARCHAR(30) DEFAULT 'open',
//   reporter_id INTEGER NOT NULL,
//   created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
//   updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
// );