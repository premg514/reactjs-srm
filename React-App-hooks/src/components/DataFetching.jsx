import { useState, useEffect } from "react";
import "./DataFetching.css";

function ProductsPage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products") //Calling API
      .then((response) => response.json()) //
      .then((data) => {
        setProducts(data.products);
      });
  }, []);

  return (
    <div className="products-container">
      <h1 className="products-title">Products List</h1>

      <div className="products-grid">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <img
              className="product-image"
              src={product.thumbnail}
              alt={product.title}
            />

            <h3 className="product-title">{product.title}</h3>

            <p className="product-description">{product.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductsPage;
