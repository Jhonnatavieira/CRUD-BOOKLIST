import express from 'express';
import cors from 'cors';
import bookRoutes from './routes/bookRoutes.js';
import { createTables } from './db.js';

const app = express();
app.use(cors());
app.use(express.json());
app.use(bookRoutes);

createTables().then(() => {
    app.listen(3000, () => {
        console.log('Servidor rodando em http://localhost:3000')
    });
});
