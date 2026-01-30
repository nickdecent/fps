import express from 'express';
import cors from 'cors';
import authRoutes from './auth.js';
import inventoryRoutes from './inventory.js';
import buildRoutes from './builds.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/inventory', inventoryRoutes);
app.use('/api/builds', buildRoutes);

app.get('/', (req, res) => {
    res.send('SynaxLab API is running');
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
