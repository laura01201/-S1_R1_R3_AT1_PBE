import pool from "../database/connection.js";

class CategorysRepository {
  async getAll() {
    const [rows] = await pool.query("SELECT * FROM Categorias");
    return rows;
  }

  async getById(id) {
    const [rows] = await pool.query("SELECT * FROM Categoria WHERE id = ?", [
      id,
    ]);
    return rows[0];
  }

  async desativarPorCategoria(categoriaId) {
    await pool.query("UPDATE produtos SET status = 0 WHERE categoria_id = ?", [
      categoriaId,
    ]);
  }

  async countByCategoria(categoriaId) {
    const [rows] = await pool.query(
      `SELECT COUNT(*) as total FROM categorias WHERE categoria_id = ?`,
      [categoriaId],
    );

    return rows[0].total;
  }

  async countDestaque() {
    const [rows] = await pool.query(
      "SELECT COUNT(*) as total FROM categorias WHERE destaque = 1",
    );
    return rows[0].total;
  }

  async createCategory(categoria) {
    const [result] = await pool.query(
      `INSERT INTO categorias
        (nome, descricao, status) VALUES (?, ?, ?)`,
      [categoria.nome, categoria.descricao, categoria.status],
    );

    return result.insertId;
  }

  async updateCategory(id, categoria) {
    const [result] = await pool.query(
      `UPDATE categorias SET
        nome = ?,
        descricao = ?,
        status = ?
        WHERE id = ?
        `,
      [categoria.nome, categoria.descricao, categoria.status, id],
    );

    return result.affectedRows;
  }

  async deleteCategory(id) {
    const [result] = await pool.query(`DELETE FROM categorias WHERE id = ?`, [
      id,
    ]);

    return result.affectedRows;
  }
}

export default new CategorysRepository();
