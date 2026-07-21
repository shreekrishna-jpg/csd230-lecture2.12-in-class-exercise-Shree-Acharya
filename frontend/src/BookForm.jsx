import { useState } from 'react';

import api from './api/axiosConfig';

function BookForm({ onBookAdded }) {
    const [title, setTitle] =
        useState('');
    const [author, setAuthor] =
        useState('');
    const [price, setPrice] =
        useState(0.0);

    const handleSubmit = (event) => {
        event.preventDefault();

        const newBook = {
            title,
            author,
            price: parseFloat(price),
            copies: 10
        };

        api
            .post('/rest/books', newBook)
            .then((response) => {
                alert(
                    'Book saved to the RSA-secured database!'
                );

                onBookAdded(response.data);

                setTitle('');
                setAuthor('');
                setPrice(0.0);
            })
            .catch((error) => {
                console.error(
                    'Book save error:',
                    error
                );

                alert(
                    'Could not save the book. Only administrators can add books.'
                );
            });
    };

    return (
        <form
            onSubmit={handleSubmit}
            style={{
                border: '2px solid blue',
                padding: '20px',
                marginBottom: '20px'
            }}
        >
            <h3>
                Add New Book — Secured with Axios
            </h3>

            <input
                type="text"
                placeholder="Title"
                value={title}
                onChange={(event) =>
                    setTitle(event.target.value)
                }
                required
            />

            <input
                type="text"
                placeholder="Author"
                value={author}
                onChange={(event) =>
                    setAuthor(event.target.value)
                }
                required
            />

            <input
                type="number"
                min="0"
                step="0.01"
                placeholder="Price"
                value={price}
                onChange={(event) =>
                    setPrice(event.target.value)
                }
                required
            />

            <button type="submit">
                Save to RSA Backend
            </button>
        </form>
    );
}

export default BookForm;