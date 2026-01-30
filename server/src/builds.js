import express from 'express';
import prisma from './db.js';
import jwt from 'jsonwebtoken';

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_dev_key';

// Middleware to authenticate user
const authenticate = (req, res, next) => {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ error: 'Unauthorized' });

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;
        next();
    } catch (err) {
        return res.status(401).json({ error: 'Invalid token' });
    }
};

// Save a Build
router.post('/', authenticate, async (req, res) => {
    try {
        const { name, parts, totalPrice } = req.body;
        const build = await prisma.savedBuild.create({
            data: {
                userId: req.user.userId,
                name,
                parts: JSON.stringify(parts),
                totalPrice
            }
        });
        res.json(build);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to save build' });
    }
});

// Get My Builds
router.get('/', authenticate, async (req, res) => {
    try {
        const builds = await prisma.savedBuild.findMany({
            where: { userId: req.user.userId },
            orderBy: { createdAt: 'desc' }
        });
        res.json(builds);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch builds' });
    }
});

// Delete a Build
router.delete('/:id', authenticate, async (req, res) => {
    try {
        const { id } = req.params;
        // Ensure user owns the build
        const build = await prisma.savedBuild.findUnique({ where: { id } });
        if (!build || build.userId !== req.user.userId) {
            return res.status(403).json({ error: 'Forbidden' });
        }

        await prisma.savedBuild.delete({ where: { id } });
        res.json({ message: 'Deleted' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete' });
    }
});

export default router;
