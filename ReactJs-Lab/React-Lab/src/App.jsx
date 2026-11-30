import { useEffect, useState } from "react";
import Login from "./LibraryMangement/Login";

const API = "https://6a87de9b7b483fa21fe86a76.mockapi.io/api/v1/books";

function App() {
  const [user, setUser] = useState(null);
  const [books, setBooks] = useState([]);

  // GET ALL BOOKS
  const getBooks = () => {
    fetch(API)
      .then((res) => res.json())
      .then((data) => setBooks(data));
  };

  // DELETE BOOK
  const deleteBook = (id) => {
    fetch(`${API}/${id}`, {
      method: "DELETE",
    }).then(() => {
      getBooks();
    });
  };

  useEffect(() => {
    if (user) {
      getBooks();
    }
  }, [user]);

  // LOGIN PAGE
  if (!user) {
    return <Login setUser={setUser} />;
  }

  return (
    <div>
      <h1>Library Management System</h1>

      <h2>Welcome {user.username}</h2>

      <button className="logout" onClick={() => setUser(null)}>
        Logout
      </button>

      <hr />

      {user.role === "Librarian" ? (
        <>
          <h2>Librarian Page</h2>

          {books.map((book) => (
            <div className="books" key={book.id}>
              <p>
                {book.id} - {book.title} - {book.author}
              </p>

              <button className="delete" onClick={() => deleteBook(book.id)}>
                Delete
              </button>
            </div>
          ))}
        </>
      ) : (
        <>
          <h2>User Page</h2>

          {books.map((book) => (
            <div className="books" key={book.id}>
              <p>
                {book.id} - {book.title} - {book.author}
              </p>
            </div>
          ))}
        </>
      )}
    </div>
  );
}

export default App;