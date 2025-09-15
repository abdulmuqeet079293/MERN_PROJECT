import React from 'react';
import { Link } from 'react-router-dom';
import '../../App.css';

const Card = ({ title, imageUrl, linkTo }) => {
  return (
    <div className="category-card-wrapper">
      
      {/* This link displays the title (e.g., "Delicious Food") */}
      <Link to={linkTo} className="category-card-title-link">
        <h3>{title}</h3>
      </Link>

      {/* This link displays the clickable image */}
      <Link to={linkTo} className="card">
        <img src={imageUrl} alt={title} className="card-image" />
        <div className="card-overlay"></div>
      </Link>
      
    </div>
  );
};

export default Card;

