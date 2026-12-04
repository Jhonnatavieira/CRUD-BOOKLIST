import sqlite3 from 'sqlite3'
import { open } from 'sqlite'

export async function openDb() {
    return open({
        filename: '../database.db',
        driver: sqlite3.Database
    });
}

export async function createTables() {
    const db = await openDb();
    await db.exec(`

    CREATE TABLE IF NOT EXISTS book (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        author TEXT NOT NULL,
        description TEXT NOT NULL,
        publication_year INTEGER,
        genre TEXT NOT NULL DEFAULT 'other'
    );

        `)
}