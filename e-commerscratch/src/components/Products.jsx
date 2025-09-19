import Card from "./Card";
import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { CartContext } from "../Context/CartContext";

const Products = () => {
  let [products, setProducts] = useState([]);

  let { cart, setCart } = useContext(CartContext);

  const navigate = useNavigate();

  const handleAddToCart = (product) => {
    // You can pass state or use context for cart logic
    setCart([...cart, product]);
  };
  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await fetchProducts();
        setProducts(result);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchData();
  }, []);

  async function fetchProducts() {
    let productsData = await axios.get("https://dummyjson.com/products");
    let data = productsData.data.products;
    console.log(data);
    return data;
  }
  return (
    <div>
      <h2>Products</h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {products.map((product) => 
          <Card
            key={product.id}
            product={product}
            onAddToCart={handleAddToCart}
          ></Card>
        )}
      </div>
    </div>
  );
};

export default Products;
