
import React from "react";
import Explorer from "./explorer";

function Data({ product }) {
  return (
    <div style={{ width: "600px", margin: "auto" }}>
      <h1 style={{ textAlign: "center" }}>🌍 Useful Links</h1>

      {product.map((item) => (
        <Explorer key={item.id} item={item} />
      ))}
    </div>
  );
}

export default Data;