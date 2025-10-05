import React from "react";
import ProductList from "./components/ProductList";

import laptopimg from "./assets/laptop.jpeg";
import smartphoneimg from "./assets/smartphone.jpeg";
import headphonesimg from "./assets/headphones.jpeg";
import smartwatchimg from "./assets/smartwatch.jpeg";

const App = () => {
  const products = [
    { name: "Laptop", price: 1200, discount: 100, availability: true, image: laptopimg },
    { name: "Smartphone", price: 800, discount: 0, availability: false, image: smartphoneimg },
    { name: "Headphones", price: 150, discount: 20, availability: true, image: headphonesimg },
    { name: "Smartwatch", price: 250, discount: 0, availability: true, image: smartwatchimg },
  ];

  return (
    <div className="app">
      <h1>E-commerce Products</h1>
      <ProductList products={products} />
    </div>
  );
};

export default App;

