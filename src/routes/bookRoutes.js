import { Router } from "express";
import { openDb } from "../db.js";

const router = Router();

router.get('/api/book', async (req, res) => {
    const db = await openDb();
    const books = await db.all('SELECT * FROM book');

    res.json(books);
});

router.post('/api/book', async (req, res) => {
    const { title, author, description, publication_year, genre } = req.body;

    if (!title || !author || !description || !publication_year || !genre) {
        return res.status(400).json({ error: 'All fields are required' })
    }

    const db = await openDb();
    const result = await db.run(
        'INSERT INTO book (title, author, description, publication_year, genre) VALUES (? ,? ,? ,? ,?)',
        title, author, description, publication_year, genre
    );

    res.status(201).json({id: result.lastID});
});

export default router;