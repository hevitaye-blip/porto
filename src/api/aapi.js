const productContainer = document.getElementById("product-container");

fetch("https://fakestoreapi.com/products")
  .then((response) => response.json())
  .then((products) => {
    products.forEach((product) => {
      productContainer.innerHTML += `
        <div>
          <img src="${product.image}" width="100">
          <h3>${product.title}</h3>
          <p>$${product.price}</p>
               <button>🛒 Add to Cart</button>
        </div>
        <hr>
      `;
    });
  })
  .catch((error) => {
    console.log(error);
  });
