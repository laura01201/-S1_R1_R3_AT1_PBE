import Product from "../models/ProductModel.js";
import ProductsRepository from "../repositories/ProductRepository.js";
import Categorys from "../models/CategoryModel.js";
import {
  validarCamposObrigatorios,
  validarPreco,
  validarEstoque,
} from "../validators/ProductValidator.js";

class ProductService {
  async listar() {
    return await ProductsRepository.getAll();
  }

  async createProduct(data) {
    validarCamposObrigatorios(data);
    validarPreco(data);
    validarEstoque(data);

    // getById (idCorreto)
    // Vai me retornar todas as infrmações da categoria!
    let category = await Categorys.getById(data.categoria_id);
    // está armazenado o resultado
    if (!category) {
      throw new Error("Categoria não existe!");
    }

    if (category.status === 0) {
      throw new Error(
        "Não é posssível cadastrar produto em categoria desativada!",
      );
    }

    if (data.destaque) {
      const totalDestaque = await ProductsRepository.countDestaque();

      if (totalDestaque >= 5) {
        throw new Error("Limite os produtos em destaque foi atingido!");
      }
    }

    // Model --> Cuida da estrutura dos dados
    const produto = new Product(data);

    // Repository --> Cuida do banco (INSERT, UPDATE, SELECT)
    return await ProductsRepository.createProduct(produto);
  }

  async atualizar(id, data) {
    if (!id) {
      throw new Error("ID do Produto é obrigatório");
    }

    const produtoAtual = await ProductsRepository.getById(id);

    if (!produtoAtual) {
      throw new Error("Produto não encontrado!");
    }

    if (data.categoria_id) {
      const categoria = await Categorys.getById(data.categoria_id);

      if (!categoria || categoria.status === 0) {
        throw new Error("Categoria inválida ou desativada!");
      }
    }

    validarCamposObrigatorios(data);
    validarPreco(data);
    validarEstoque(data);

    if (data.destaque && !produtoAtual.destaque) {
      const totalDestaque = await ProductsRepository.countDestaque();

      if (totalDestaque >= 5) {
        throw new Error("Limite de produtos em destaque foi atingido!");
      }
    }

    // Model --> Cuida da estrutura dos dados
    const produto = new Product(data);

    // Repository --> Cuida do banco (INSERT, UPDATE, SELECT)
    return await ProductsRepository.updateProduct(id, produto);
  }

  async deletar(id) {
    if (!id) {
      throw new Error("ID do Produto é obrigatório");
    }

    return await ProductsRepository.deleteProduct(id);
  }
}

export default new ProductService();
