
import { pool } from "../../db";




/* CREATE */
export const createIssueDB = async (data: any) => {
  const result = await pool.query(
    `INSERT INTO issues (title,description,type,reporter_id)
     VALUES ($1,$2,$3,$4) RETURNING *`,
    [data.title, data.description, data.type, data.reporter_id]
  );

  return result.rows[0];
};

/* GET ALL */
export const getAllIssuesDB = async (
  sort = "newest",
  type?: string,
  status?: string
) => {
  let query = `SELECT * FROM issues`;
  const values: any[] = [];
  const conditions: string[] = [];

  if (type) {
    values.push(type);
    conditions.push(`type=$${values.length}`);
  }

  if (status) {
    values.push(status);
    conditions.push(`status=$${values.length}`);
  }

  if (conditions.length) {
    query += " WHERE " + conditions.join(" AND ");
  }

  query += sort === "oldest"
    ? " ORDER BY created_at ASC"
    : " ORDER BY created_at DESC";

  const result = await pool.query(query, values);

  const issues = result.rows;

  const ids = [...new Set(issues.map(i => i.reporter_id))];

  let usersMap: any = {};

  if (ids.length) {
    const users = await pool.query(
      `SELECT id,name,role FROM users WHERE id = ANY($1)`,
      [ids]
    );

    users.rows.forEach(u => {
      usersMap[u.id] = u;
    });
  }

  return issues.map(i => ({
    ...i,
    reporter: usersMap[i.reporter_id] || null,
  }));
};

/* GET BY ID */
export const getIssueByIdDB = async (id: number) => {
  const result = await pool.query(`SELECT * FROM issues WHERE id=$1`, [id]);
  return result.rows[0];
};

/* UPDATE */
export const updateIssueDB = async (id: number, data: any) => {
  const result = await pool.query(
    `UPDATE issues SET title=$1,description=$2,type=$3,updated_at=NOW()
     WHERE id=$4 RETURNING *`,
    [data.title, data.description, data.type, id]
  );

  return result.rows[0];
};

export const deleteIssueDB = async (id: number) => {
  const result = await pool.query(
    `DELETE FROM issues
     WHERE id = $1
     RETURNING *`,
    [id]
  );

  return result.rows[0];
};