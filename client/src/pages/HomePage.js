import React from 'react';
import Card from '../components/UI/Card';
import '../App.css'; // Corrected Path

// Using local images from the public/images folder
const foodImg = "/images/afghani-chicken.jpg"; 
const drinksImg = "/images/mojito.jpg";
const sweetsImg = "/images/gulab-jamun.jpg";

const HomePage = () => {
  return (
    <div className="home-container">
      <h2>Order Your Favorite Food</h2>
      <p>Select a category to begin.</p>
      <div className="card-container">
        <Card title="Delicious Food" imageUrl={foodImg} linkTo="/food" />
        <Card title="Refreshing Drinks" imageUrl={drinksImg} linkTo="/drinks" />
        <Card title="Tempting Sweets" imageUrl={sweetsImg} linkTo="/sweets" />
      </div>
    </div>
  );
};

export default HomePage;

