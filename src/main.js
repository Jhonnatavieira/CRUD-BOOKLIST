const bookForm = document.querySelector("#bookForm");
const editBookForm = document.querySelector("#editBookForm")
const deleteBookForm = document.querySelector("#deleteBookForm")
const searchForm = document.querySelector("#searchForm")
const searchInput = document.querySelector("#searchInput")

const tableOfBooks = document.querySelector("#tableOfBooks");

// registration form
bookForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const formData = new FormData(bookForm);

    const data = Object.fromEntries(formData.entries());

    try {
        const result = await registerBook(data);
        
        console.log("Book registered successfully: ", result);

    } catch (error) {
        console.log("Error registering book: ", error);
    }

});

// edit form
editBookForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const id  = editBookForm.dataset.id;

    const formData = new FormData(editBookForm);

    const data = Object.fromEntries(formData.entries());

    try {
        const result = await updateBook(id, data)

        console.log("Book updated successfully:", result);

    } catch (error) {
        console.log(error);
    }

})

// delete form
deleteBookForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const id  = deleteBookForm.dataset.id;

    try {
        const result = await deleteBook(id)
        console.log("Book deleted successfully:", result);
        
    } catch (error) {
        console.log(error);
    }
})

// search form
searchForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const query = searchInput.value.trim();

    if (!query){
        loadBooks()
        return;
    } 

    await searchBookByTitle(query);
})

tableOfBooks.addEventListener("click", async function (e) {
    const button = e.target.closest("button[data-action");
    if (!button) return;

    const action = button.dataset.action;
    const id = button.dataset.id;

    if (action === "edit") {

        try {
            const book = await getBookById(id);

            editBookForm.dataset.id = book.id;

            document.querySelector("#editBookNameInput").value = book.title
            document.querySelector("#editBookAuthorInput").value = book.author
            document.querySelector("#editBookYearInput").value = book.publication_year
            document.querySelector("#editBookGenreInput").value = book.genre
            document.querySelector("#editBookDescriptionTextarea").value = book.description
        } catch (error) {
            console.log(error);
        }
        
    }

    if (action === "delete"){

        try {
            const book = await getBookById(id);
            deleteBookForm.dataset.id = book.id;

            document.querySelector("#bookName").innerHTML = book.title
        } catch (error) {
            console.log(error);
        }
        
    }

});















async function registerBook(data){
    try {
        const response = await fetch("http://localhost:3000/api/book", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        })

        if (!response.ok) {
            throw new Error("Error in register");
        }

        const result = await response.json();

        return result;
    } catch (error) {
        console.error("Failed to register book:", error);
        throw error;
    }
}





async function loadBooks() {
    try {

        const response = await fetch("http://localhost:3000/api/book");

        if (!response.ok) {
            throw new Error("Error in the fetch");
        }

        const books = await response.json();

        tableOfBooks.innerHTML = "";

        if (books.length === 0) {
            tableOfBooks.innerHTML = `
                <tr>
                    <td colspan="6">Nenhum livro cadastrado, começe cadastrando um livro</td>
                </tr>
            `;
            return;
        }

        books.forEach(book => {
            tableOfBooks.innerHTML += `
            <tr>
                <td>${book.id}</td>
                <td>${book.title}</td>
                <td>${book.author}</td>
                <td>${book.publication_year}</td>
                <td>${book.genre}</td>
                <td>
                    <div>
                        <button 
                            type="button" 
                            class="btn-solid border" 
                            data-action = "edit"
                            data-id = "${book.id}"
                            data-bs-toggle="dialog"
                            data-bs-target="#bookEditDialog"
                            title="Editar livro">
                            

                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-pencil" viewBox="0 0 16 16">
                                <path d="M12.146.146a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1 0 .708l-10 10a.5.5 0 0 1-.168.11l-5 2a.5.5 0 0 1-.65-.65l2-5a.5.5 0 0 1 .11-.168zM11.207 2.5 13.5 4.793 14.793 3.5 12.5 1.207zm1.586 3L10.5 3.207 4 9.707V10h.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.5h.293zm-9.761 5.175-.106.106-1.528 3.821 3.821-1.528.106-.106A.5.5 0 0 1 5 12.5V12h-.5a.5.5 0 0 1-.5-.5V11h-.5a.5.5 0 0 1-.468-.325"/>
                            </svg>

                        </button>

                        <button 
                            type="button"
                            class="btn-solid theme-danger"
                            data-action = "delete"
                            data-id = "${book.id}"
                            data-bs-toggle="dialog"
                            data-bs-target="#bookDeleteDialog"
                            title="Deletar livro">
                            
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="white" class="bi bi-trash2-fill" viewBox="0 0 16 16">
                                <path d="M2.037 3.225A.7.7 0 0 1 2 3c0-1.105 2.686-2 6-2s6 .895 6 2a.7.7 0 0 1-.037.225l-1.684 10.104A2 2 0 0 1 10.305 15H5.694a2 2 0 0 1-1.973-1.671zm9.89-.69C10.966 2.214 9.578 2 8 2c-1.58 0-2.968.215-3.926.534-.477.16-.795.327-.975.466.18.14.498.307.975.466C5.032 3.786 6.42 4 8 4s2.967-.215 3.926-.534c.477-.16.795-.327.975-.466-.18-.14-.498-.307-.975-.466z"/>
                            </svg>

                        </button>
                    </div>
                </td>
            </tr>
            `
        });
    } catch (error) {
        console.log(error)
    }
};

async function getBookById(id) {
    try {
        const response = await fetch(`http://localhost:3000/api/book/${id}`);

        if (!response.ok) {
            throw new Error("Failed to fetch book");
        }

        const book = await response.json();

        return book
    } catch (error) {
        console.log("Failed to get book: " + error);
        throw error;        
    }
};

async function updateBook(id, data) {
    try {
        const response = await fetch(`http://localhost:3000/api/book/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        })

        if (!response.ok) {
            throw new Error("Failed updating book");
        }
        
        const result = await response.json();

        return result;
    } catch (error) {
        console.log("Failed to update the book: " + error);
        throw error; 
    }
}

async function deleteBook(id){
    try {
        const response = await fetch(`http://localhost:3000/api/book/${id}`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json"
            }
        })

        if (!response.ok) {
            throw new Error("Failed deleting book");
        }

    } catch (error) {
        console.log("Failed to update the book: " + error);
        throw error; 
    }
}

async function searchBookByTitle(title) {
    try {

        const response = await fetch(
            `http://localhost:3000/api/book/search?title=${encodeURIComponent(title)}`
        );

        if (!response.ok) {
            throw new Error("Error searching books");
        }

        const books = await response.json();

        tableOfBooks.innerHTML = "";

        if (books.length === 0) {
            tableOfBooks.innerHTML = `
                <tr>
                    <td colspan="6">Nenhum livro encontrado.</td>
                </tr>
            `;
            return;
        }

        books.forEach(book => {
            tableOfBooks.innerHTML += `
            <tr>
                <td>${book.id}</td>
                <td>${book.title}</td>
                <td>${book.author}</td>
                <td>${book.publication_year}</td>
                <td>${book.genre}</td>
                <td>
                    <div>
                        <button 
                            type="button" 
                            class="btn-solid border" 
                            data-action = "edit"
                            data-id = "${book.id}"
                            data-bs-toggle="dialog"
                            data-bs-target="#bookEditDialog">
                            

                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-pencil" viewBox="0 0 16 16">
                                <path d="M12.146.146a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1 0 .708l-10 10a.5.5 0 0 1-.168.11l-5 2a.5.5 0 0 1-.65-.65l2-5a.5.5 0 0 1 .11-.168zM11.207 2.5 13.5 4.793 14.793 3.5 12.5 1.207zm1.586 3L10.5 3.207 4 9.707V10h.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.5h.293zm-9.761 5.175-.106.106-1.528 3.821 3.821-1.528.106-.106A.5.5 0 0 1 5 12.5V12h-.5a.5.5 0 0 1-.5-.5V11h-.5a.5.5 0 0 1-.468-.325"/>
                            </svg>

                        </button>

                        <button 
                            type="button"
                            class="btn-solid theme-danger"
                            data-action = "delete"
                            data-id = "${book.id}"
                            data-bs-toggle="dialog"
                            data-bs-target="#bookDeleteDialog">
                            
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="white" class="bi bi-trash2-fill" viewBox="0 0 16 16">
                                <path d="M2.037 3.225A.7.7 0 0 1 2 3c0-1.105 2.686-2 6-2s6 .895 6 2a.7.7 0 0 1-.037.225l-1.684 10.104A2 2 0 0 1 10.305 15H5.694a2 2 0 0 1-1.973-1.671zm9.89-.69C10.966 2.214 9.578 2 8 2c-1.58 0-2.968.215-3.926.534-.477.16-.795.327-.975.466.18.14.498.307.975.466C5.032 3.786 6.42 4 8 4s2.967-.215 3.926-.534c.477-.16.795-.327.975-.466-.18-.14-.498-.307-.975-.466z"/>
                            </svg>

                        </button>
                    </div>
                </td>
            </tr>
            `
        });
    } catch (error) {
        console.log(error)
    }
};

loadBooks();