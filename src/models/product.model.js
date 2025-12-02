import mongoose from 'mongoose';

// Definir el esquema del producto
const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  stock: {
    type: Number,
    required: true,
    min: 0,
    default: 0
  },
  category: {
    type: String,
    trim: true
  }
}, {
  timestamps: true // Agrega createdAt y updatedAt automáticamente
});

// Crear el modelo de Producto
const Product = mongoose.model('Product', productSchema);

// Métodos para interactuar con la base de datos
export const findAll = async () => {
  try {
    return await Product.find();
  } catch (error) {
    console.error('Error en Product.findAll:', error);
    throw new Error('Error al obtener productos de MongoDB');
  }
};

export const findById = async (id) => {
  try {
    return await Product.findById(id);
  } catch (error) {
    console.error('Error en Product.findById:', error);
    throw new Error('Error al obtener producto de MongoDB');
  }
};

export const create = async (productData) => {
  try {
    const newProduct = new Product(productData);
    return await newProduct.save();
  } catch (error) {
    console.error('Error en Product.create:', error);
    throw new Error('Error al crear producto en MongoDB');
  }
};

export const deleteById = async (id) => {
  try {
    const result = await Product.findByIdAndDelete(id);
    return result !== null;
  } catch (error) {
    console.error('Error en Product.deleteById:', error);
    throw new Error('Error al eliminar producto de MongoDB');
  }
};