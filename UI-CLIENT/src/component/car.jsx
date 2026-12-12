import React from 'react';


const Car = ({ make, model, year, price, image }) => {
  const formattedPrice = Number(price).toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  });

  return (
    <li className="car-card">
      <div className="car-card__accent" />

      {image && (
        <div className="car-card__image-wrapper">
          <img
            src={image}
            alt={`${year} ${make} ${model}`}
            className="car-card__image"
          />
        </div>
      )}

      <div className="car-card__body">
        <div className="car-card__meta">
          <span className="car-card__make">{make}</span>
          <span className="car-card__year">{year}</span>
        </div>
        <h3 className="car-card__model">{model}</h3>
      </div>

      <div className="car-card__footer">
        <div className="car-card__price-box">
          <span className="car-card__price-label">Price</span>
          <span className="car-card__price">{formattedPrice}</span>
        </div>
        <button type="button" className="car-card__btn">
          View Details
        </button>
      </div>
    </li>
  );
};

export default Car;