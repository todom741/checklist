import { useState } from 'react';
import './App.css';

interface ChecklistItem {
  id: number;
  text: string;
  checked: boolean;
  color: 'red' | 'green' | 'blue';
  weight: number;
}

function App() {
  const [items, setItems] = useState<ChecklistItem[]>([
    { id: 1, text: '10,000 steps', checked: false, color: 'red', weight: 5 },
    { id: 2, text: 'Use Sunscreen', checked: false, color: 'blue', weight: 5 },
    { id: 3, text: 'Drink 100 ounces of water', checked: false, color: 'blue', weight: 10 },
    { id: 4, text: 'Save $60', checked: false, color: 'green', weight: 20 },
  ]);

  const toggleItem = (id: number) => {
    setItems(items.map(item =>
      item.id === id ? { ...item, checked: !item.checked } : item
    ));
  };

  // Weighted calculations
  const totalWeight = items.reduce((sum, item) => sum + item.weight, 0);
  const completedWeight = items.reduce((sum, item) => 
    sum + (item.checked ? item.weight : 0), 0
  );
  
  const progressPercent = totalWeight > 0 
    ? Math.round((completedWeight / totalWeight) * 100) 
    : 0;
  
  const goalReached = progressPercent >= 70;

  // Weighted progress per color
  const redWeight = items
    .filter(i => i.color === 'red')
    .reduce((sum, i) => sum + i.weight, 0);
  const greenWeight = items
    .filter(i => i.color === 'green')
    .reduce((sum, i) => sum + i.weight, 0);
  const blueWeight = items
    .filter(i => i.color === 'blue')
    .reduce((sum, i) => sum + i.weight, 0);

  const redCompletedWeight = items
    .filter(i => i.color === 'red' && i.checked)
    .reduce((sum, i) => sum + i.weight, 0);
  const greenCompletedWeight = items
    .filter(i => i.color === 'green' && i.checked)
    .reduce((sum, i) => sum + i.weight, 0);
  const blueCompletedWeight = items
    .filter(i => i.color === 'blue' && i.checked)
    .reduce((sum, i) => sum + i.weight, 0);

  return (
    <div className="app">
      <div className="checklist">
        <h1>My Checklist</h1>

        {/* Progress Bar - Now weighted */}
        <div className="progress-container">
          <div className={`progress-bar ${goalReached ? 'goal-reached' : ''}`}>
            <div 
              className="progress-segment red" 
              style={{ width: `${redWeight > 0 ? (redCompletedWeight / totalWeight) * 100 : 0}%` }} 
            />
            <div 
              className="progress-segment green" 
              style={{ width: `${greenWeight > 0 ? (greenCompletedWeight / totalWeight) * 100 : 0}%` }} 
            />
            <div 
              className="progress-segment blue" 
              style={{ width: `${blueWeight > 0 ? (blueCompletedWeight / totalWeight) * 100 : 0}%` }} 
            />
            
            {/* 70% Goal Marker */}
            <div className="progress-goal" />
          </div>
          <div className="progress-labels">
            <div>{progressPercent}% Complete</div>
            <div>{completedWeight} / {totalWeight} points</div>
          </div>
        </div>

        <div className="items">
          {items.map((item) => (
            <div
              key={item.id}
              className={`item ${item.checked ? 'checked' : ''}`}
              onClick={() => toggleItem(item.id)}
            >
              <div className={`checkbox ${item.color}`}></div>
              <span className="text">{item.text}</span>
              <div className="weight">({item.weight})</div>
              <div className={`color-dot ${item.color}`} />
            </div>
          ))}
        </div>

        <div className="stats">
          {completedWeight} of {totalWeight} points completed
        </div>
      </div>
    </div>
  );
}

export default App;