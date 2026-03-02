import React from 'react';
import { Heart, Star } from 'lucide-react';

const RecipeCard = ({ item, isFavorite, toggleFav, getRecipeDetails }) => {
  return (
    <div className="food-card" onClick={() => getRecipeDetails(item.id)}>
      <div className="img-holder">
        <img src={item.image} alt={item.title} />
        <Heart 
          className="fav-icon" 
          size={22} 
          onClick={(e) => toggleFav(e, item)}
          fill={isFavorite ? "red" : "rgba(0,0,0,0.3)"} 
          color="white" 
        />
      </div>
      <div className="food-title">{item.title}</div>
      <div className="food-info">
        <span className="rating"><Star size={12} fill="white"/> 4.2</span> • 30 MINS
      </div>
    </div>
  );
};

export default RecipeCard;