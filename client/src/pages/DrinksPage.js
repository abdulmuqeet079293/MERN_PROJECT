import React, { useState, useEffect } from 'react';
import MenuItem from '../components/UI/MenuItem';
import '../App.css';

const DrinksPage = () => {
  const [coldDrinks, setColdDrinks] = useState([]);
  const [beverages, setBeverages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        setLoading(true);
        const res = await fetch('/api/menu'); // Fetch from your new backend
        const data = await res.json();
        
        // Filter the data to get the correct categories
        setColdDrinks(data.filter(item => item.category === 'coldDrinks'));
        setBeverages(data.filter(item => item.category === 'beverages'));
        setLoading(false);
      } catch (error) {
        console.error("Failed to fetch menu:", error);
        setLoading(false);
      }
    };

    fetchMenu();
  }, []);

  // Show a loading message while data is being fetched
  if (loading) {
    return <div className="page-container"><h2>Loading Menu...</h2></div>;
  }

  return (
    <div className="page-container">
      <h1>Drinks & Beverages</h1>
      <div className="menu-section">
        <h2>Cold Drinks</h2>
        <div className="menu-items-container">
          {coldDrinks.map(item => <MenuItem key={item.id} item={item} />)}
        </div>
      </div>
      <div className="menu-section">
        <h2>Beverages</h2>
        <div className="menu-items-container">
          {beverages.map(item => <MenuItem key={item.id} item={item} />)}
        </div>
      </div>
    </div>
  );
};

export default DrinksPage;

