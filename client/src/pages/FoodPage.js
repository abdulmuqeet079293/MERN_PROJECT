import React, { useState, useEffect } from 'react';
import MenuItem from '../components/UI/MenuItem';
import '../App.css';

const FoodPage = () => {
  const [starters, setStarters] = useState([]);
  const [mainCourses, setMainCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        setLoading(true);
        const res = await fetch('/api/menu'); // Fetch from your backend
        const data = await res.json();
        
        setStarters(data.filter(item => item.category === 'starters'));
        setMainCourses(data.filter(item => item.category === 'mainCourses'));
        setLoading(false);
      } catch (error) {
        console.error("Failed to fetch menu:", error);
        setLoading(false);
      }
    };

    fetchMenu();
  }, []);

  if (loading) {
    return <div className="page-container"><h2>Loading Menu...</h2></div>;
  }

  return (
    <div className="page-container">
      <h1>Food Menu</h1>
      <div className="menu-section">
        <h2>Starters</h2>
        <div className="menu-items-container">
          {starters.map(item => <MenuItem key={item.id} item={item} />)}
        </div>
      </div>
      <div className="menu-section">
        <h2>Main Courses</h2>
        <div className="menu-items-container">
          {mainCourses.map(item => <MenuItem key={item.id} item={item} />)}
        </div>
      </div>
    </div>
  );
};

export default FoodPage;

  