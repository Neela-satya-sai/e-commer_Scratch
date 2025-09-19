import React from 'react';
import Navbar from './components/Navbar';
import './App.css';
import { Routes, Route, Link } from 'react-router-dom';
import Products from './components/Products';
import Cart from './components/Cart';


function App() {
  return (
    <div>
      <Navbar></Navbar>
      {/* <nav>
        <Link to="/">Products</Link> | <Link to="/cart">Cart</Link>
      </nav> */}

      <Routes>
        <Route path="/Products" element={<Products />} />
        <Route path="/Cart" element={<Cart />} />
      </Routes>
    </div>

  );
}

export default App;
