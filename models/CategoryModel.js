// import pool from "../database/connection.js";

// async function getById(id) {
//   const [rows] = await pool.query("SELECT * FROM Categorias WHERE id = ?", [
//     id,
//   ]);
//   return rows[0];
// }

// async function updateStatus(id, status) {
//   const [rows] = await pool.query(
//     "UPDATE categoria SET status = ? WHERE id = ?",
//     [status, id],
//   );
//   return rows;
// }

// async function getAllCategory() {
//   const [rows] = await pool.query("SELECT * FROM Categorias");
//   return rows;
// }

// async function createCategory(Categorys) {
//   const { nome, descricao } = Categorys;

//   const [result] = await pool.query(
//     `INSERT INTO Categorias
//         (nome, descricao
//         ) VALUES (?, ?)`,
//     [nome, descricao],
//   );

//   return result.insertId;
// }

// async function updateCategory(id, Categorys) {
//   const { nome, descricao } = Categorys;

//   const [result] = await pool.query(
//     `UPDATE Categorias SET
//         nome = ?,
//         descricao = ?
//         WHERE id = ?
//         `,
//     [nome, descricao, id],
//   );

//   return result.affectedRows;
// }

// async function deleteCategory(id) {
//   const [result] = await pool.query(`DELETE FROM Categorias WHERE id = ?`, [
//     id,
//   ]);

//   return result.affectedRows;
// }

// export default {
//   getAllCategory,
//   createCategory,
//   updateCategory,
//   deleteCategory,
//   getById,
//   updateStatus,
// };

class Category {
  constructor({ nome, descricao, status }) {
    this.nome = nome;
    this.descricao = descricao;
    this.status = status;
  }
}

export default Category;
