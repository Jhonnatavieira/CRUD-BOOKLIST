import { Router } from "express";
import { openDb } from "../db.js";

const router = Router();

router.get('/api/book', async (req, res) => {
    const db = await openDb();
    const books = await db.all('SELECT * FROM book');

    res.json(books);
});

router.get("/api/book/search", async (req, res) => {
    const db = await openDb();
    const { title } = req.query;

    const books = await db.all(
        "SELECT * FROM book WHERE title LIKE ?", [`%${title}%`]
    )

    res.json(books);
})

router.get('/api/book/:id', async (req, res) => {
    const db  = await openDb();
    const book = await db.get('SELECT * FROM book WHERE id = ?', req.params.id);

    if(!book){
        return res.status(404).json({error: "book not found"});
    }

    res.json(book);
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

router.put('/api/book/:id', async (req, res) => {
    const { id } = req.params;

    const { title, author, description, publication_year, genre } = req.body;

    if ( !title || !author || !description || !publication_year || !genre) {
        return res.status(400).json({ error: 'All fields are required' })
    }

    const db = await openDb();
    const result = await db.run(
        'UPDATE book SET title = ?, author = ?, description = ?, publication_year = ?, genre= ? WHERE id = ?',
        title, author, description, publication_year, genre, id
    );

    if(result.changes === 0){
        return res.status(404).json({error: "book not found"});
    }

    res.json(true);
});


router.delete('/api/book/:id', async (req, res) => {
    const db  = await openDb();
    const result = await db.run('DELETE FROM book WHERE id = ?', req.params.id);

    if(result.changes === 0){
        return res.status(404).json({error: "book not found"});
    }

    res.json(true);
});

export default router;