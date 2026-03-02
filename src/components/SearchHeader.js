import React from 'react';
import { Search } from 'lucide-react';
import FilterBar from './FilterBar'; 

const SearchHeader = ({ query, setQuery, handleSearch, diet, setDiet }) => {
  return (
    <header className="search-container">
      <h2>Delicious Recipes at your fingertips</h2>
      
      <form onSubmit={handleSearch} className="search-input-wrapper">
        <input 
          type="text" 
          placeholder="Search recipes..." 
          value={query} 
          onChange={(e) => setQuery(e.target.value)} 
        />
        <button type="submit"><Search size={20}/></button>
      </form>

      <FilterBar diet={diet} setDiet={setDiet} />
      
    </header>
  );
};

export default SearchHeader;