import * as productsService from '../services/products.service.js';

export const getAllProducts = async (req, res) => {
  try {
    const products = await productsService.getAll();
    res.json({
      success: true,
      count: products.length,
      data: products
    });
  } catch (error) {
    console.error('Error al obtener productos:', error);
    res.status(500).json({
      error: 'Error del servidor',
      message: 'No se pudieron obtener los productos',
      status: 500
    });
  }
};

export const getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await productsService.getById(id);

    if (!product) {
      return res.status(404).json({
        error: 'No encontrado',
        message: `Producto con ID ${id} no encontrado`,
        status: 404
      });
    }

    res.json({
      success: true,
      data: product
    });
  } catch (error) {
    console.error('Error al obtener producto:', error);
    res.status(500).json({
      error: 'Error del servidor',
      message: 'No se pudo obtener el producto',
      status: 500
    });
  }
};

export const createProduct = async (req, res) => {
  try {
    const productData = req.body;

    // Validar datos requeridos
    if (!productData.name || !productData.price) {
      return res.status(400).json({
        error: 'Datos incompletos',
        message: 'Nombre y precio son requeridos',
        status: 400
      });
    }

    const newProduct = await productsService.create(productData);

    res.status(201).json({
      success: true,
      message: 'Producto creado exitosamente',
      data: newProduct
    });
  } catch (error) {
    console.error('Error al crear producto:', error);
    res.status(500).json({
      error: 'Error del servidor',
      message: 'No se pudo crear el producto',
      status: 500
    });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await productsService.remove(id);

    if (!deleted) {
      return res.status(404).json({
        error: 'No encontrado',
        message: `Producto con ID ${id} no encontrado`,
        status: 404
      });
    }

    res.json({
      success: true,
      message: 'Producto eliminado exitosamente'
    });
  } catch (error) {
    console.error('Error al eliminar producto:', error);
    res.status(500).json({
      error: 'Error del servidor',
      message: 'No se pudo eliminar el producto',
      status: 500
    });
  }
};