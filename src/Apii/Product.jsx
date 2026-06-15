import { useEffect, useState } from "react";
import "./product.css";
function Product() {
  const [products, setProducts] = useState([]);
  const [allProducts, setAllProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((response) => response.json())
      .then((data) => {
        setProducts(data);
        setAllProducts(data);
      })
      .catch((error) => console.log(error));
  }, []);

  const showAllProducts = () => {
    setProducts(allProducts);
  };

  const showCheaperProducts = () => {
    const cheap = allProducts.filter((product) => product.price < 20);
    setProducts(cheap);
  };

  return (
    <div>
      <div className="button-container">
        <button className="btn all-btn" onClick={showAllProducts}>
          All Products
        </button>

        <button className="btn cheap-btn" onClick={showCheaperProducts}>
          Cheaper Products
        </button>
      </div>

      <div id="product-container">
        {products.map((product) => (
          <div key={product.id} className="product">
            <img src={product.image} alt={product.title} />
            <h3>{product.title}</h3>
            <p>${product.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Product;