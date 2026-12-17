import React from "react";
import "./Cards.css";

const makeFallback = (name) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="220" viewBox="0 0 200 220">
      <rect width="200" height="220" fill="#1e293b"/>
      <text x="100" y="115" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#ffffff" text-anchor="middle">${name}</text>
    </svg>`
  )}`;

const Cards = ({ itemsData, label = "Item" }) => {
  if (!itemsData) {
    return <p>Loading {label}...</p>;
  }

  if (itemsData.length === 0) {
    return <p>No {label} found.</p>;
  }

  return (
    <div className="cards-container">
      {itemsData.slice(0, 20).map((item, index) => (
        <div className="card" key={item.id ?? `${item.name}-${index}`}>
          <img
            src={item.image || makeFallback(item.name)}
            alt={item.name}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = makeFallback(item.name);
            }}
          />
          <h2>{item.name}</h2>
          <p>{item.info}</p>
        </div>
      ))}
    </div>
  );
};

export default Cards;