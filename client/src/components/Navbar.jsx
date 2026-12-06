
import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext.jsx';

function Navbar() {
  const { readingList } = useReadingList();

  return (
    <header className="site-header">
      <Link to="/" className="logo">BookShelf</Link>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/space-booking">Book a space</Link>
        <Link to="/login">Login</Link>
        <span>Reading list: {readingList.length}</span>
      </nav>
    </header>
  );
}

export default Navbar;
