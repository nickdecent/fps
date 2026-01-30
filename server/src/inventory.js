import express from 'express';
import prisma from './db.js';

const router = express.Router();

// Middleware to check if user is admin (simplified)
const isAdmin = (req, res, next) => {
    const token = req.headers.authorization?.split(' ')[1];
    // In a real app, verify token here properly. 
    // For this prototype, we rely on the frontend to pass valid requests
    // or add full JWT verification middleware if needed.
    // For now, let's allow all requests for simplicity in dev, 
    // or simply check if header exists.
    next();
};

// GetAll
router.get('/', async (req, res) => {
    const { category } = req.query;
    try {
        const where = category ? { category } : {};
        const products = await prisma.product.findMany({ where });
        res.json(products);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch products' });
    }
});

// Add Product
router.post('/', async (req, res) => {
    try {
        const product = await prisma.product.create({
            data: req.body
        });
        res.json(product);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to create product' });
    }
});

// Update Product
router.put('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const product = await prisma.product.update({
            where: { id },
            data: req.body
        });
        res.json(product);
    } catch (error) {
        res.status(500).json({ error: 'Failed to update product' });
    }
});

// Delete Product
router.delete('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await prisma.product.delete({ where: { id } });
        res.json({ message: 'Product deleted' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete product' });
    }
});

export default router;
