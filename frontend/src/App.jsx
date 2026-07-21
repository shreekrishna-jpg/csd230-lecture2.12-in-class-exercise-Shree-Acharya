import { useEffect, useState } from 'react';
import { Route, Routes } from 'react-router';

import api from './api/axiosConfig';
import { useAuth } from './provider/AuthProvider';

import Navbar from './Navbar';
import Home from './Home';
import Book from './Book';
import BookForm from './BookForm.jsx';
import ProtectedRoute from './routes/ProtectedRoute';

import './App.css';

function App() {
  const {
    token,
    setToken,
    logout,
    isAdmin
  } = useAuth();

  const [books, setBooks] = useState([]);
  const [username, setUsername] =
      useState('admin');
  const [password, setPassword] =
      useState('admin');
  const [loading, setLoading] =
      useState(true);

  /*
   * Request a JWT from Spring Boot.
   */
  const handleLogin = async (event) => {
    event.preventDefault();

    try {
      const response = await fetch(
          '/api/auth/token',
          {
            method: 'POST',
            headers: {
              'Content-Type':
                  'application/json'
            },
            body: JSON.stringify({
              username,
              password
            })
          }
      );

      if (!response.ok) {
        alert(
            'Login failed. Check your username and password.'
        );

        return;
      }

      const data = await response.json();

      setToken(data.token);

      alert(
          'Handshake successful! RSA token received.'
      );
    } catch (error) {
      console.error(
          'Login error:',
          error
      );

      alert(
          'Could not connect to the Spring Boot server.'
      );
    }
  };

  /*
   * Load the books when the user has a token.
   */
  useEffect(() => {
    if (!token) {
      setBooks([]);
      setLoading(false);
      return;
    }

    setLoading(true);

    api
        .get('/rest/books')
        .then((response) => {
          setBooks(response.data);
        })
        .catch((error) => {
          console.error(
              'Could not load books:',
              error
          );
        })
        .finally(() => {
          setLoading(false);
        });
  }, [token]);

  /*
   * Add a saved book to the current list.
   */
  const handleAddBook = (newBook) => {
    setBooks((currentBooks) => [
      ...currentBooks,
      newBook
    ]);
  };

  /*
   * Delete a book from the backend.
   */
  const handleDeleteBook = (id) => {
    const confirmed = window.confirm(
        'Delete this book?'
    );

    if (!confirmed) {
      return;
    }

    api
        .delete(`/rest/books/${id}`)
        .then(() => {
          setBooks((currentBooks) =>
              currentBooks.filter(
                  (book) => book.id !== id
              )
          );
        })
        .catch((error) => {
          console.error(
              'Delete error:',
              error
          );

          alert(
              'Delete failed. Only administrators can delete books.'
          );
        });
  };

  /*
   * Update a book in the backend.
   */
  const handleUpdateBook = (
      id,
      updatedBook
  ) => {
    api
        .put(
            `/rest/books/${id}`,
            updatedBook
        )
        .then((response) => {
          setBooks((currentBooks) =>
              currentBooks.map((book) =>
                  book.id === id
                      ? response.data
                      : book
              )
          );
        })
        .catch((error) => {
          console.error(
              'Update error:',
              error
          );

          alert(
              'Update failed. Only administrators can update books.'
          );
        });
  };

  if (loading) {
    return (
        <h2>
          Connecting to DigitalReads RSA
          Server...
        </h2>
    );
  }

  /*
   * Display the login form when there is no token.
   */
  if (!token) {
    return (
        <div className="login-container">
          <h1>DigitalReads Login</h1>

          <form onSubmit={handleLogin}>
            <div>
              <label htmlFor="username">
                Username
              </label>

              <input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(event) =>
                      setUsername(
                          event.target.value
                      )
                  }
                  required
              />
            </div>

            <div>
              <label htmlFor="password">
                Password
              </label>

              <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(event) =>
                      setPassword(
                          event.target.value
                      )
                  }
                  required
              />
            </div>

            <button type="submit">
              Get RSA Token
            </button>
          </form>
        </div>
    );
  }

  return (
      <div
          className="app-container"
          style={{
            maxWidth: '900px',
            margin: '0 auto',
            padding: '20px'
          }}
      >
        <Navbar
            username={username}
            onLogout={logout}
        />

        <Routes>
          <Route
              path="/"
              element={<Home />}
          />

          <Route
              element={<ProtectedRoute />}
          >
            <Route
                path="/inventory"
                element={
                  <div className="book-list">
                    <h1>
                      Inventory Management
                    </h1>

                    <p>
                      Current role:{' '}
                      <strong>
                        {isAdmin
                            ? 'Administrator'
                            : 'User'}
                      </strong>
                    </p>

                    {books.length === 0 ? (
                        <p>
                          No books were found.
                        </p>
                    ) : (
                        <div
                            style={{
                              display: 'flex',
                              flexDirection:
                                  'column'
                            }}
                        >
                          {books.map((book) => (
                              <Book
                                  key={book.id}
                                  {...book}
                                  onDelete={
                                    handleDeleteBook
                                  }
                                  onUpdate={
                                    handleUpdateBook
                                  }
                              />
                          ))}
                        </div>
                    )}
                  </div>
                }
            />

            <Route
                path="/add"
                element={
                  <div>
                    <h1>
                      Add to Digital Library
                    </h1>

                    <BookForm
                        onBookAdded={
                          handleAddBook
                        }
                    />
                  </div>
                }
            />
          </Route>
        </Routes>
      </div>
  );
}

export default App;