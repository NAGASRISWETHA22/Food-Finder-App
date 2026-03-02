import React from 'react';
const FilterBar = ({ diet, setDiet }) => {
  const diets = [
    { id: '', label: 'All', icon: '🍽️' },
    { id: 'vegetarian', label: 'Veg', icon: '🌱' },
    { id: 'non-veg', label: 'Non-Veg', icon: '🍗' },
    { id: 'vegan', label: 'Vegan', icon: '🥦' },
    { id: 'paleo', label: 'Paleo', icon: '🥩' }
  ];

  return (
    <div className="filter-bar">
      {diets.map((d) => (
        <button 
          key={d.id}
          className={diet === d.id ? 'active-f' : ''} 
          onClick={() => setDiet(d.id)}
        >
          {d.icon} {d.label}
        </button>
      ))}
    </div>
  );
};

export default FilterBar;