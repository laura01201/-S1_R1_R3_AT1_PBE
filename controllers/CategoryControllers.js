import CategoryService from "../services/CategoryService.js";

class CategoryController {
  async index(req, res, next) {
    try {
      const category = await CategoryService.listar();
      res.json(category);
    } catch (error) {
      next(error);
    }
  }

  async store(req, res, next) {
    try {
      await CategoryService.createCategory(req.body);
      res.json(201).json({ message: "Categoria cadastrado com sucesso!" });
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const { id } = req.params;
      await CategoryService.updateCategory(id, req.body);
      res.status(201).json({ message: "Categoria atualizado com sucesso!" });
    } catch (error) {
      next(error);
    }
  }

  async destroy(req, res, next) {
    try {
      const { id } = req.params;

      await CategoryService.deleteCategory(id);
      res.status(201).json({ message: "Categpria removido com sucesso!" });
    } catch (error) {
      next(error);
    }
  }
}
export default new CategoryController();

// async function store(req, res) {
//   try {
//     const Categorias = req.body;

//     await categorys.createCategory(Categorias);
//     res.status(201).json({ message: "Categoria sucedida" });
//   } catch (error) {
//     res.status(500).json({ error: "Erro na categoria" });
//   }
// }

// async function update(req, res) {
//   try {
//     const { id } = req.params;
//     const Categorias = req.body;

//     await categorys.updateCategory(id, Categorias);
//     res.status(201).json({ message: "Categoria atualizado com sucesso!" });
//   } catch (error) {
//     res.json({ error: "Erro ao atualizar categoria!" });
//   }
// }

// async function destroy(req, res) {
//   try {
//     const { id } = req.params;

//     await categorys.deleteCategory(id);
//     res.status(200).json({ message: "Categoria removido com sucesso!" });
//   } catch (error) {
//     res.json({ error: "Erro ao remover categoria!" });
//   }
// }
