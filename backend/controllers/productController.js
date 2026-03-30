// productController.js

// Sample product data
let products = [];

// Function to get all products
const getProducts = (req, res) => {
    res.json(products);
};

// Function to get a single product by ID
const getProduct = (req, res) => {
    const productId = req.params.id;
    const product = products.find(p => p.id === productId);
    if (product) {
        res.json(product);
    } else {
        res.status(404).send('Product not found');
    }
};

// Function to create a new product
const createProduct = (req, res) => {
    const newProduct = req.body;
    newProduct.id = (products.length + 1).toString(); // Simple ID assignment
    products.push(newProduct);
    res.status(201).json(newProduct);
};

// Function to update an existing product by ID
const updateProduct = (req, res) => {
    const productId = req.params.id;
    const productIndex = products.findIndex(p => p.id === productId);
    if (productIndex !== -1) {
        products[productIndex] = { ...products[productIndex], ...req.body };
        res.json(products[productIndex]);
    } else {
        res.status(404).send('Product not found');
    }
};

// Function to delete a product by ID
const deleteProduct = (req, res) => {
    const productId = req.params.id;
    const productIndex = products.findIndex(p => p.id === productId);
    if (productIndex !== -1) {
        products.splice(productIndex, 1);
        res.status(204).send();
    } else {
        res.status(404).send('Product not found');
    }
};

module.exports = { getProducts, getProduct, createProduct, updateProduct, deleteProduct };