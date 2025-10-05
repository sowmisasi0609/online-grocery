import React from "react";
import ProductCard from "./ProductCard";

const ProductList = ({ products }) => {
  return (
    <div className="product-list" style={{ display: "flex", flexWrap: "wrap" }}>
      {products.map((product, index) => (
        <ProductCard
          key={index}
          name={product.name}
          price={product.price}
          discount={product.discount}
          availability={product.availability}
          image={product.image}
        />
      ))}
    </div>
  );
};

export default ProductList;
