import React, { useState } from 'react';
import { useCart } from '../../context/CartContext';
import toast from 'react-hot-toast';
import '../../App.css';

const MenuItem = ({ item }) => {
  const { addItemToCart } = useCart();
  // Set the default selected restaurant to the first one in the list
  const [selectedRestaurant, setSelectedRestaurant] = useState(item.prices[0]);

  // Calculate min and max prices to display the range
  const minPrice = Math.min(...item.prices.map(p => p.price));
  const maxPrice = Math.max(...item.prices.map(p => p.price));

  const handleSelectChange = (e) => {
    const newSelected = item.prices.find(p => p.name === e.target.value);
    setSelectedRestaurant(newSelected);
  };

  const handleAddToCart = () => {
    // Create a new item object to add to the cart
    const itemToAdd = {
      id: item.id,
      name: item.name,
      imageUrl: item.imageUrl,
      price: selectedRestaurant.price,
      restaurant: selectedRestaurant.name,
      // Create a unique ID for cart items (e.g., "1-Pista House")
      cartId: `${item.id}-${selectedRestaurant.name}`
    };
    addItemToCart(itemToAdd);
    toast.success(`${item.name} from ${selectedRestaurant.name} added!`);
  };

  return (
    <div className="menu-item">
      <img src={item.imageUrl} alt={item.name} className="menu-item-image" />
      <div className="menu-item-details">
        <h4>{item.name}</h4>
        {/* This will display the price range */}
        <p className="price-range">₹{minPrice} - ₹{maxPrice}</p>
        
        {/* This is the new restaurant dropdown */}
        <select className="restaurant-select" value={selectedRestaurant.name} onChange={handleSelectChange}>
          <option value="" disabled>Choose a restaurant</option>
          {item.prices.map(priceInfo => (
            <option key={priceInfo.name} value={priceInfo.name}>
              {priceInfo.name} - ₹{priceInfo.price}
            </option>
          ))}
        </select>
      </div>
      <button onClick={handleAddToCart}>Add to Cart</button>
    </div>
  );
};

export default MenuItem;

