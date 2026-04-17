import React from 'react';
import './App.css';
import BarChart from './components/BarChart';
import PieChart from './components/PieChart';
import LineChart from './components/LineChart';
import BubbleChart from './components/BubbleChart';

import customersBySeatingPerDay from './data/CustomersBySeatingPerDay.json';
import customersBySeating from './data/AvgCustomersBySeating.json';
import ordersPerDay from './data/OrdersPerDay.json';
import ordersByStationPerDay from './data/OrdersByStationPerDay.json';

function App() {
  const [selectedSeating, setSelectedSeating] = React.useState('all');

  const filteredData =
    selectedSeating === 'all'
      ? customersBySeatingPerDay
      : customersBySeatingPerDay.map((d) => ({
          timestamp: d.timestamp,
          breakfast: selectedSeating === 'breakfast' ? d.breakfast : 0,
          lunch: selectedSeating === 'lunch' ? d.lunch : 0,
          earlyDinner: selectedSeating === 'firstDinner' ? d.earlyDinner : 0,
          lateDinner: selectedSeating === 'secondDinner' ? d.lateDinner : 0,
        }));

  return (
    <div className="dashboard">
      <h1>Restaurant Dashboard</h1>
      <select
        value={selectedSeating}
        onChange={(e) => setSelectedSeating(e.target.value)}
      >
        <option value="all">All Seatings</option>
        <option value="breakfast">Breakfast</option>
        <option value="lunch">Lunch</option>
        <option value="firstDinner">First Dinner</option>
        <option value="secondDinner">Second Dinner</option>
      </select>
      <div className="chart-grid">
        <div className="chart-cell">
          <BarChart results={filteredData} />
        </div>
        <div className="chart-cell">
          <LineChart results={ordersPerDay} />
        </div>
        <div className="chart-cell">
          <BubbleChart results={ordersByStationPerDay} />
        </div>
        <div className="chart-cell">
          <PieChart results={customersBySeating} />
        </div>
      </div>
    </div>
  );
}

export default App;
