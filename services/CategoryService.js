import Categorys from "../models/CategoryModel.js";
import CategorysRepository from "../repositories/CategoryRepository.js";
import ProductsRepository from "../repositories/ProductRepository.js";

class CategorysService {
  async listar() {
    return await CategorysRepository.getAll();
  }

  async createCategory(data) {
    return await CategorysRepository.createCategory(data);
  }

  async desativar(id) {
    if (!id || isNaN(id)) {
      throw new Error("ID da categoria é obrigatório!");
    }

    // Verificando se a categoria existe
    const categoria = Categorys.getById(id);

    if (!categoria) {
      throw new Error("Categoria não encontrada!");
    }

    // Desativando a categoria encontrada!
    await Categorys.updateStatus(id, 0);

    // Desativando produtos da categoria
    await ProductsRepository.desativarPorCategoria(id);

    return { message: "Categoria e produto desativados com sucesso!" };
  }

  async updateCategory(id, data) {
    if (!id) {
      throw new Error("ID da Categoria é obrigatório");
    }
    return await CategorysRepository.updateCategory(id, data);
  }

  async deleteCategory(id) {
    const totalProdutos = await ProductsRepository.countByCategoria(id);

    if (totalProdutos > 0) {
      throw new Error(
        "Não é possível excluir categoria com produtos vinculados",
      );
    }

    if (!id) {
      throw new Error("ID do Produto é obrigatório");
    }

    return await CategorysRepository.deleteCategory(id);
  }
}

export default new CategorysService();
