import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Container } from 'react-bootstrap';
import { BookProvider } from './context/BookContext';
import AppNavbar from './components/Navbar';
import Home from './pages/Home';
import AddBook from './pages/AddBook';
import EditBook from './pages/EditBook';
import ViewBook from './pages/ViewBook';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <BookProvider>
      <Router>
        <AppNavbar />
        <Container>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/add" element={<AddBook />} />
            <Route path="/edit/:id" element={<EditBook />} />
            <Route path="/view/:id" element={<ViewBook />} />
          </Routes>
        </Container>
      </Router>
    </BookProvider>
  );
}

export default App;