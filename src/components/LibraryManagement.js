import { useState } from "react";

export default function LibraryManagement() {
  const [books, setBooks] = useState([
    { id: 1, title: "The Great Gatsby", author: "F. Scott Fitzgerald" },
    { id: 2, title: "To Kill a Mockingbird", author: "Harper Lee" },
  ]);

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [search, setSearch] = useState("");

  const addBook = () => {
    if (!title || !author) return;

    setBooks([...books, { id: Date.now(), title, author }]);
    setTitle("");
    setAuthor("");
  };

  const removeBook = (id) => {
    setBooks(books.filter((b) => b.id !== id));
  };

  const filtered = books.filter((b) =>
    b.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-center">
        Library Management System
      </h1>

      <input
        placeholder="Search books..."
        className="border p-2 w-full mb-4 rounded"
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="flex gap-2 mb-6">
        <input
          placeholder="Book Title"
          className="border p-2 rounded flex-1"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          placeholder="Author"
          className="border p-2 rounded flex-1"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />

        <button
          onClick={addBook}
          className="bg-blue-600 text-white px-4 rounded"
        >
          Add Book
        </button>
      </div>

      {filtered.map((b) => (
        <div
          key={b.id}
          className="bg-white shadow p-4 rounded flex justify-between mb-3"
        >
          <div>
            <h3 className="font-semibold">{b.title}</h3>
            <p className="text-gray-500">by {b.author}</p>
          </div>

          <button
            onClick={() => removeBook(b.id)}
            className="bg-red-500 text-white px-3 rounded"
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}
