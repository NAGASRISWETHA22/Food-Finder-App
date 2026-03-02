import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { ChevronLeft } from 'lucide-react';
import Navbar from './components/Navbar';
import SearchHeader from './components/SearchHeader';
import RecipeCard from './components/RecipeCard';
import RecipeModal from './components/RecipeModal';
import './App.css';

const API_KEY = process.env.REACT_APP_SPOONACULAR_KEY;

function App() {
  const [recipes, setRecipes] = useState([]);
  const [query, setQuery] = useState('');
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isFavView, setIsFavView] = useState(false);
  const [darkMode, setDarkMode] = useState(localStorage.getItem('theme') === 'dark');
  const [diet, setDiet] = useState('');
  const [location, setLocation] = useState('Salem, India');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [favorites, setFavorites] = useState(JSON.parse(localStorage.getItem('favs')) || []);

  useEffect(() => {
    document.body.className = darkMode ? 'dark-theme' : '';
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);
  const fetchRecipes = useCallback(async (searchQuery = query) => {
    if (!API_KEY) {
      console.error("API Key missing! Check your .env file.");
      return;
    }

    setLoading(true);
    setIsFavView(false);
    try {
      let url = diet === 'non-veg' 
        ? `https://api.spoonacular.com/recipes/complexSearch?apiKey=${API_KEY}&query=${searchQuery}&includeIngredients=meat,chicken,fish,egg&number=12&addRecipeNutrition=true`
        : `https://api.spoonacular.com/recipes/complexSearch?apiKey=${API_KEY}&query=${searchQuery}&diet=${diet}&number=12&addRecipeNutrition=true`;
      
      const res = await axios.get(url);
      setRecipes(res.data.results || []);
    } catch (err) { 
      console.error("Fetch Error:", err);
      if (err.response?.status === 402) alert("API Limit reached. Please try again later.");
    }
    setLoading(false);
  }, [diet, query]); 

  useEffect(() => {
    fetchRecipes();
  }, [fetchRecipes]); 

  const handleSearch = (e) => { 
    e.preventDefault(); 
    fetchRecipes(query); 
  };

  const toggleFav = (e, recipe) => {
    e.stopPropagation();
    let updated = favorites.some(f => f.id === recipe.id)
      ? favorites.filter(f => f.id !== recipe.id)
      : [...favorites, recipe];
    setFavorites(updated);
    localStorage.setItem('favs', JSON.stringify(updated));
  };

  const getRecipeDetails = async (id) => {
    try {
      const res = await axios.get(`https://api.spoonacular.com/recipes/${id}/information?apiKey=${API_KEY}&includeNutrition=true`);
      setSelectedRecipe(res.data);
    } catch (err) { 
      alert("Error fetching details"); 
    }
  };

  const displayList = isFavView ? favorites : recipes;

  return (
    <div className="app-wrapper">
      <Navbar 
        location={location} setLocation={setLocation} 
        isFavView={isFavView} setIsFavView={setIsFavView} 
        favoritesCount={favorites.length}
        darkMode={darkMode} setDarkMode={setDarkMode}
        isLoggedIn={isLoggedIn} handleAuth={() => setIsLoggedIn(!isLoggedIn)}
        setDiet={setDiet}
      />

      {!isFavView && (
        <SearchHeader 
          query={query} 
          setQuery={setQuery} 
          handleSearch={handleSearch} 
          diet={diet} 
          setDiet={setDiet} 
        />
      )}

      <main className="recipe-section">
        <div className="section-header">
          {isFavView && <ChevronLeft onClick={() => setIsFavView(false)} className="back-icon" />}
          <h3>{isFavView ? "Your Favorites ❤️" : (diet ? `${diet.toUpperCase()} Specials` : "Top Picks")}</h3>
        </div>

        {loading ? (
          <div className="loader">Cooking...</div>
        ) : (
          <div className="grid-container">
            {displayList.length > 0 ? (
              displayList.map(item => (
                <RecipeCard 
                  key={item.id} 
                  item={item} 
                  isFavorite={favorites.some(f => f.id === item.id)}
                  toggleFav={toggleFav}
                  getRecipeDetails={getRecipeDetails}
                />
              ))
            ) : (
              <div className="no-results">No recipes found. Try searching something else!</div>
            )}
          </div>
        )}
      </main>

      <RecipeModal selectedRecipe={selectedRecipe} setSelectedRecipe={setSelectedRecipe} />
    </div>
  );
}

export default App;