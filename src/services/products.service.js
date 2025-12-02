import * as ProductModel from '../models/product.model.js';

export const getAll = async () => {
  try {
    return await ProductModel.findAll();
  } catch (error) {
    console.error('Error en getAll service:', error);
    throw error;
  }
};

export const getById = async (id) => {
  try {
    return await ProductModel.findById(id);
  } catch (error) {
    console.error('Error en getById service:', error);
    throw error;
  }
};

export const create = async (productData) => {
  try {
    return await ProductModel.create(productData);
  } catch (error) {
    console.error('Error en create service:', error);
    throw error;
  }
};

export const remove = async (id) => {
  try {
    return await ProductModel.deleteById(id);
  } catch (error) {
    console.error('Error en remove service:', error);
    throw error;
  }
};