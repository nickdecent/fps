import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { OAuth2Client } from 'google-auth-library';
import prisma from './db.js';

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_dev_key';
// NOTE: for dev, this might be undefined, so client.verifyIdToken might fail if not set in .env
// We will handle graceful degradation or dev mode mock if needed.
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// Basic Email/Pass Register
router.post('/register', async (req, res) => {
    const { email, password } = req.body;

    try {
        const existingUser = await prisma.user.findUnique({ where: { email } });
        if (existingUser) {
            return res.status(400).json({ error: 'User already exists' });
        }

        const passwordHash = await bcrypt.hash(password, 10);
        const user = await prisma.user.create({
            data: {
                email,
                passwordHash,
                role: 'USER'
            }
        });

        res.json({ message: 'User created successfully', userId: user.id });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Basic Email/Pass Login
router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await prisma.user.findUnique({ where: { email } });
        if (!user || !user.passwordHash) {
            return res.status(400).json({ error: 'Invalid credentials' });
        }

        const validPassword = await bcrypt.compare(password, user.passwordHash);
        if (!validPassword) {
            return res.status(400).json({ error: 'Invalid credentials' });
        }

        const token = jwt.sign(
            { userId: user.id, email: user.email, role: user.role },
            JWT_SECRET,
            { expiresIn: '24h' }
        );

        res.json({ token, user: { email: user.email, role: user.role, avatar: user.avatar } });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Google Login
router.post('/google-login', async (req, res) => {
    const { token } = req.body;
    console.log("Login attempt with token:", token ? token.substring(0, 15) + '...' : 'none');

    try {
        let email, googleId, name, picture;

        // --- DEV BYPASS ---
        if (token === 'DEV_TOKEN_BYPASS') {
            console.log("Using Dev Bypass Login");
            email = 'dev@synaxlab.com';
            googleId = 'dev_123456789';
            name = 'Dev User';
            picture = 'https://ui-avatars.com/api/?name=Dev+User&background=0D8ABC&color=fff';
        } else {
            // Real verification
            const ticket = await client.verifyIdToken({
                idToken: token,
                audience: process.env.GOOGLE_CLIENT_ID
            });
            const payload = ticket.getPayload();
            email = payload.email;
            googleId = payload.sub;
            name = payload.name;
            picture = payload.picture;
        }
        // ------------------

        // Upsert User
        let user = await prisma.user.findUnique({ where: { email } });

        if (!user) {
            user = await prisma.user.create({
                data: {
                    email,
                    googleId,
                    avatar: picture,
                    role: 'USER'
                }
            });
        } else {
            // Link or Update
            user = await prisma.user.update({
                where: { id: user.id },
                data: { googleId, avatar: picture }
            });
        }

        const jwtToken = jwt.sign(
            { userId: user.id, email: user.email, role: user.role },
            JWT_SECRET,
            { expiresIn: '24h' }
        );

        res.json({ token: jwtToken, user: { email: user.email, role: user.role, avatar: user.avatar, name } });
    } catch (error) {
        console.error("Google Auth Error:", error);
        res.status(400).json({ error: 'Invalid Google Token or Server Misconfiguration' });
    }
});

export default router;
