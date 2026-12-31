import { fileURLToPath } from 'node:url';
import express from 'express';
import compression from 'compression';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';

dotenv.config();

const app = express();

app.use(helmet());

app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173'
}));

app.use(express.json());

app.get('/api/health', (req, res) => {
    res.status(200).json({
        status: 'ok',
        timestamp: new Date().toISOString()
    });
});

const staging = process.env.NODE_ENV === 'staging';
if (staging) {
    const dist = fileURLToPath(new URL('../../client/dist/', import.meta.url));
    app.use(compression());
    app.use(express.static(dist));
    app.get('/{*path}', (req, res, next) => {
        if (req.path.startsWith('/api/') || !req.accepts('html')) return next();
        res.sendFile('index.html', { root: dist });
    });
}

const PORT = process.env.PORT || 5000;

app.listen(PORT, staging ? '127.0.0.1' : undefined, () => {
    console.log(`Server running on port ${PORT}`);
});
