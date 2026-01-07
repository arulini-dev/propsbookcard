// BookList.jsx
import BookCard from './BookCard';

const BookList = ({ books }) => {
  const listStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '20px'
  };

  return (
    <div style={listStyle}>
      {books.map((book, index) => (
        <BookCard 
          key={index} 
          title={book.title} 
          author={book.author} 
          description={book.description} 
        />
      ))}
    </div>
  );
};

export default BookList;