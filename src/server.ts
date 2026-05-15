// import express, { type Application, type Request, type Response } from "express";
// import {Pool} from "pg";
// const app:Application = express();

// const port = 3000;
// app.use(express.json());
// // app.use(express.text());
// app.use(express.urlencoded({extended:true}));
// const pool =new Pool({
//   connectionString: "postgresql://neondb_owner:npg_d7FeVrE3StRJ@ep-billowing-recipe-aqxsq8ul.c-8.us-east-1.aws.neon.tech/neondb?sslmode=require",
// });
// const initDB = async () => {
//   try {
//     await pool.query(`
//       CREATE TABLE users(
//         id SERIAL PRIMARY KEY,
//         name VARCHAR(20),
//         email VARCHAR(20) NOT NULL,
//         password VARCHAR(20) NOT NULL,
//         is_active BOOLEAN DEFAULT true,
//         age INT,
//         created_at TIMESTAMP DEFAULT NOW(),
//         updated_at TIMESTAMP DEFAULT NOW()
//       )
//     `);

//     console.log("database connected success ✅");
//   } catch (error) {
//     console.log(error);
//   }
// };
// initDB();
// app.get('/', (req :Request, res:Response) => {
//     res.status(200).json({
//         message:"Express Server",
//         "author":"Next Level",
//     })
// });
// app.post("/api/users", async (req: Request, res: Response) => {
//   const { name, email, password, age } = req.body;

//   const result = await pool.query(
//     `
//     INSERT INTO users(name,email,password,age)
//     VALUES($1,$2,$3,$4)
//     RETURNING *
//     `,
//     [name, email, password, age]
//   );

//   res.status(201).json({
//     success: true,
//     data: result.rows[0],
//   });
// });

// app.get("/api/users", async (req: Request, res: Response) => {
//   try {
//     const result = await pool.query(`
//       SELECT * FROM users
//     `);

//     res.status(200).json({
//       success: true,
//       message: "Users retrieved successfully!",
//       data: result.rows,
//     });
//   } catch (error :any) {
    

//     res.status(500).json({
//       success: false,
//       message: "Failed to retrieve users",
//       error,
//     });
//   }
// });
// app.get("/api/users/:id", async (req: Request, res: Response) => {
//   try {
//     const { id } = req.params;

//     console.log(id);

//     const result = await pool.query(
//       `
//       SELECT * FROM users
//       WHERE id = $1
//       `,
//       [id]
//     );
//     if(result.rows.length === 0) {
//       res.status(500).json({
//         success:false,
//         message:"user not found",
//         data:{}
//       });  
//     }

//     res.status(200).json({
//       success: true,
//       message: "Single user retrieved successfully!",
//       data: result.rows[0],
//     });
//   } catch (error) {
//     console.log(error);

//     res.status(500).json({
//       success: false,
//       message: "Failed to retrieve user",
//       error,
//     });
//   }
// }); 
// app.put("/api/users/:id", async (req: Request, res: Response) => {
//   try {
//     const { id } = req.params;
//     const { name, password, age, is_active } = req.body;

//     console.log("id", id);
//     console.log({ name, password, age, is_active });

//     const result = await pool.query(
//        `
//   UPDATE users
//   SET
//     name = COALESCE($1, name),
//     password = COALESCE($2, password),
//     age = COALESCE($3, age),
//     is_active = COALESCE($4, is_active),
//     updated_at = NOW()
//   WHERE id = $5
//   RETURNING *
//   `,
//       [name, password, age, is_active, id]
//     );

//   if (result.rows.length === 0) {
//   return res.status(404).json({
//     success: false,
//     message: "User not found",
//     data: {},
//   });
// }

//     res.status(200).json({
//       success: true,
//       message: "User updated successfully!",
//       data: result.rows[0],
//     });
//   } catch (error) {
//     console.log(error);

//     res.status(500).json({
//       success: false,
//       message: "Failed to update user",
//       error,
//     });
//   }
// });
// app.listen(port, () => {
//     console.log(`Server running on port ${port}`)
// })

import express, {
  type Application,
  type Request,
  type Response,
} from "express";
import { Pool } from "pg";

const app: Application = express();
const port = 3000;

// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// database connection
const pool = new Pool({
  connectionString:
    "postgresql://neondb_owner:npg_d7FeVrE3StRJ@ep-billowing-recipe-aqxsq8ul.c-8.us-east-1.aws.neon.tech/neondb?sslmode=verify-full",
});

// create table
const initDB = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users(
        id SERIAL PRIMARY KEY,
        name VARCHAR(50),
        email VARCHAR(50) UNIQUE NOT NULL,
        password VARCHAR(50) NOT NULL,
        is_active BOOLEAN DEFAULT true,
        age INT,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      )
    `);

    console.log("Database connected successfully ✅");
  } catch (error) {
    console.log("Database Error:", error);
  }
};

initDB();

// home route
app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "Express Server Running 🚀",
  });
});


// CREATE USER
app.post("/api/users", async (req: Request, res: Response) => {
  try {
    const { name, email, password, age } = req.body;

    // validation
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    const result = await pool.query(
      `
      INSERT INTO users(name,email,password,age)
      VALUES($1,$2,$3,$4)
      RETURNING *
      `,
      [name, email, password, age]
    );

    return res.status(201).json({
      success: true,
      message: "User created successfully!",
      data: result.rows[0],
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Failed to create user",
    });
  }
});


// GET ALL USERS
app.get("/api/users", async (req: Request, res: Response) => {
  try {
    const result = await pool.query(`
      SELECT * FROM users
      ORDER BY id ASC
    `);

    return res.status(200).json({
      success: true,
      message: "Users retrieved successfully!",
      data: result.rows,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve users",
    });
  }
});


// GET SINGLE USER
app.get("/api/users/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `
      SELECT * FROM users
      WHERE id = $1
      `,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found",
        data: {},
      });
    }

    return res.status(200).json({
      success: true,
      message: "Single user retrieved successfully!",
      data: result.rows[0],
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve user",
    });
  }
});


// UPDATE USER
app.put("/api/users/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, password, age, is_active } = req.body;

    const result = await pool.query(
      `
      UPDATE users
      SET
        name = COALESCE($1, name),
        password = COALESCE($2, password),
        age = COALESCE($3, age),
        is_active = COALESCE($4, is_active),
        updated_at = NOW()
      WHERE id = $5
      RETURNING *
      `,
      [name, password, age, is_active, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found",
        data: {},
      });
    }

    return res.status(200).json({
      success: true,
      message: "User updated successfully!",
      data: result.rows[0],
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Failed to update user",
    });
  }
});


// DELETE USER
app.delete("/api/users/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `
      DELETE FROM users
      WHERE id = $1
      RETURNING *
      `,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "User deleted successfully!",
      data: result.rows[0],
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete user",
    });
  }
});


// server
app.listen(port, () => {
  console.log(`Server running on port ${port} 🚀`);
});