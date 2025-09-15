import React, { useState, useEffect } from 'react';
import MenuItem from '../components/UI/MenuItem'; // Corrected Path
import '../App.css'; // Corrected Path

const SweetsPage = () => {
  const [traditional, setTraditional] = useState([]);
  const [desserts, setDesserts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        setLoading(true);
        const res = await fetch('/api/menu'); // Fetch from your new backend
        const data = await res.json();
        
        // Filter the data to get the correct categories
        setTraditional(data.filter(item => item.category === 'traditional'));
        setDesserts(data.filter(item => item.category === 'desserts'));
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
      <h1>Sweets & Desserts</h1>
      <div className="menu-section">
        <h2>Traditional Sweets</h2>
        <div className="menu-items-container">
          {traditional.map(item => <MenuItem key={item.id} item={item} />)}
        </div>
      </div>
      <div className="menu-section">
        <h2>Desserts</h2>
        <div className="menu-items-container">
          {desserts.map(item => <MenuItem key={item.id} item={item} />)}
        </div>
      </div>
    </div>
  );
};

export default SweetsPage;

