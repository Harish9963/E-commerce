import React from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./Navbar.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import App from "./App.jsx";
import Navbar from "./Navbar.jsx";
import ProductDetail from "./ProductDetail.jsx";
import Home from "./Home.jsx";
import Cart from "./Cart.jsx";
import { CartProvider } from "./context/CartContext.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <CartProvider>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<App />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </CartProvider>
  </BrowserRouter>
);