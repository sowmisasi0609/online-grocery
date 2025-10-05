import React from "react";

const ProductCard = ({ name, price, discount, availability, image }) => {
  return (
    <div className="product-card" style={{ border: "1px solid #ccc", padding: "10px", margin: "10px", width: "200px" }}>
      <img src={image} alt={name} style={{ width: "100%", height: "150px", objectFit: "cover" }} />
      <h3>{name}</h3>
      <p>
        Price: <b>${price}</b>{" "}
        {discount > 0 && (
          <span style={{ color: "red", marginLeft: "5px" }}>On Sale!</span>
        )}
      </p>
      <p style={{ color: availability ? "green" : "gray" }}>
        {availability ? "In Stock" : "Out of Stock"}
      </p>
    </div>
  );
};

export default ProductCard;

