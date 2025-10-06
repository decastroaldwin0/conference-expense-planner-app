import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { venueData, addonData, mealPrices } from './data';
import './ExpensePlanner.css';

const SelectionCard = ({ item, onQuantityChange, type }) => {
  const handleDecrement = () => {
    if (item.quantity > 0) onQuantityChange(item.id, item.quantity - 1);
  };
   const handleIncrement = () => {
    if (type === 'venue' && item.quantity >= item.capacity) return;
    onQuantityChange(item.id, item.quantity + 1);
  };

  return (
    <div className="card">
      <img src={item.image} alt={item.name} className="card-img" />
      <div className="card-body">
        <h3 className="card-title">{item.name}</h3>
        {type === 'venue' && <p className="card-capacity">Capacity: {item.capacity}</p>}
        <p className="card-price">${item.price}</p>
        <div className="quantity-selector">
          <button onClick={handleDecrement} disabled={item.quantity === 0}>-</button>
          <span>{item.quantity}</span>
          <button onClick={handleIncrement}>+</button>
        </div>
      </div>
    </div>
  );
};

const ExpensePlanner = () => {
  const [venues, setVenues] = useState([]);
  const [addons, setAddons] = useState([]);
  const [meals, setMeals] = useState({
    people: 0,
    breakfast: false,
    highTea: false,
    lunch: false,
    dinner: false,
  });
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    setVenues(venueData.map(v => ({ ...v, quantity: 0 })));
    setAddons(addonData.map(a => ({ ...a, quantity: 0 })));
  }, []);

  const handleClear = () => {
  setVenues(venueData.map(v => ({ ...v, quantity: 0 })));
  setAddons(addonData.map(a => ({ ...a, quantity: 0 })));
  setMeals({
    people: 0,
    breakfast: false,
    highTea: false,
    lunch: false,
    dinner: false,
  });
};


  const handleVenueQuantityChange = (id, newQuantity) => {
    setVenues(venues.map(v => (v.id === id ? { ...v, quantity: newQuantity } : v)));
  };

  const handleAddonQuantityChange = (id, newQuantity) => {
    setAddons(addons.map(a => (a.id === id ? { ...a, quantity: newQuantity } : a)));
  };

  const handleMealChange = (e) => {
    const { name, type, value, checked } = e.target;
    setMeals(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : parseInt(value, 10),
    }));
  };

  const venueTotal = venues.reduce((sum, v) => sum + v.price * v.quantity, 0);
  const addonTotal = addons.reduce((sum, a) => sum + a.price * a.quantity, 0);
  const mealTotal = (() => {
    let perPersonCost = 0;
    if (meals.breakfast) perPersonCost += mealPrices.breakfast;
    if (meals.highTea) perPersonCost += mealPrices.highTea;
    if (meals.lunch) perPersonCost += mealPrices.lunch;
    if (meals.dinner) perPersonCost += mealPrices.dinner;
    return perPersonCost * meals.people;
  })();
  const grandTotal = venueTotal + addonTotal + mealTotal;

  const formatCurrency = (amount) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(amount);

  
  const detailsRows = [
    ...venues.filter(v => v.quantity > 0).map(v => ({ name: v.name, unitCost: v.price, quantity: v.quantity, total: v.price * v.quantity })),
    ...addons.filter(a => a.quantity > 0).map(a => ({ name: a.name, unitCost: a.price, quantity: a.quantity, total: a.price * a.quantity })),
    ...Object.entries(meals).filter(([key, value]) => key !== 'people' && value).map(([key]) => ({
      name: key.charAt(0).toUpperCase() + key.slice(1),
      unitCost: mealPrices[key],
      quantity: meals.people,
      total: mealPrices[key] * meals.people
    }))
  ];
     
  return (
    <div className="planner-container">
      {}
      <div style={{ marginBottom: '20px' }}>
        <Link to="/" className="get-started-btn">←Back to Home</Link>
      </div>

      {}
      <nav className="planner-nav">
        <a href="#venues" className="nav-brand">Conference Expense Planner</a>
        <div className="nav-links">
          <a href="#venues">Venue</a>
          <a href="#addons">Add-ons</a>
          <a href="#meals">Meals</a>
        </div>
        <button className="nav-button" onClick={() => setShowModal(true)}>Show Details</button>
      </nav>

      {}
      <main className="planner-main">
        {}
        <section id="venues" className="planner-section">
          <h2 className="section-title">Venue Room Selection</h2>
          <div className="card-grid">
            {venues.map(venue => (
              <SelectionCard key={venue.id} item={venue} onQuantityChange={handleVenueQuantityChange} type="venue" />
            ))}
          </div>
          <div className="total-cost-box">Total Cost: {formatCurrency(venueTotal)}</div>
        </section>

        {}
        <section id="addons" className="planner-section">
          <h2 className="section-title">Add-ons Selection</h2>
          <div className="card-grid">
            {addons.map(addon => (
              <SelectionCard key={addon.id} item={addon} onQuantityChange={handleAddonQuantityChange} type="addon" />
            ))}
          </div>
          <div className="total-cost-box">Total Cost: {formatCurrency(addonTotal)}</div>
        </section>

        {}
        <section id="meals" className="planner-section">
          <h2 className="section-title">Meals Selection</h2>
          <div className="meals-content">
            <div className="people-input-group">
              <label htmlFor="people">Number of People:</label>
              <input type="number" id="people" name="people" value={meals.people} onChange={handleMealChange} min="1" />
            </div>
            <div className="meal-options">
              {['breakfast','highTea','lunch','dinner'].map(meal => (
                <div className="meal-option" key={meal}>
                  <input type="checkbox" id={meal} name={meal} checked={meals[meal]} onChange={handleMealChange} />
                  <label htmlFor={meal}>{meal.charAt(0).toUpperCase() + meal.slice(1)}<span>${mealPrices[meal]}</span></label>
                </div>
              ))}
            </div>
          </div>
          <div className="total-cost-box">Total Cost: {formatCurrency(mealTotal)}</div>
        </section>
      </main>

      {}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Selection Details</h2>
            <table>
              <thead>
                <tr><th>Name</th><th>Unit Cost</th><th>Quantity</th><th>Total Cost</th></tr>
              </thead>
              <tbody>
                {detailsRows.map((row, idx) => (
                  <tr key={idx}>
                    <td>{row.name}</td>
                    <td>{formatCurrency(row.unitCost)}</td>
                    <td>{row.quantity}</td>
                    <td>{formatCurrency(row.total)}</td>
                  </tr>
                ))}
                <tr>
                  <td colSpan="3"><strong>Total Cost For The Event</strong></td>
                  <td><strong>{formatCurrency(grandTotal)}</strong></td>
                </tr>
              </tbody>
            </table>
             <div className="modal-footer">
              <button className="close-btn" onClick={() => setShowModal(false)}>Close</button>
              <button className="clear-btn" onClick={handleClear}>Clear</button>
              </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExpensePlanner;
