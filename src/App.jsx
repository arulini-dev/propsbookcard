// App.js
import React from 'react';
import BookList from "./components/BookList";
function App() {
  // புத்தகங்களின் விவரங்கள் அடங்கிய array
  const booksData = [
    {
      title: "Pyramid",
      author: "Kaji",
      description: "The novel descriped pyramid."
    },
    {
      title: "Cry",
      author: "Raji",
      description: "Cry is emotion."
    },
    {
      title: "Smile ",
      author: "Mithu",
      description: "Always keep your smile."
    }
  ];

  const appStyle = {
    textAlign: 'center',
    padding: '20px',
    fontFamily: 'Arial, sans-serif'
  };

  return (
    <div style={appStyle}>
      <h1>Book List</h1>
      <BookList books={booksData} />
    </div>
  );
}

export default App;