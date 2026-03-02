import React from 'react';
import { X, Clock, Flame, Users, ChefHat, BarChart3 } from 'lucide-react';

const RecipeModal = ({ selectedRecipe, setSelectedRecipe }) => {
  if (!selectedRecipe) return null;
  const getNutrient = (name) => {
    return selectedRecipe.nutrition?.nutrients.find(n => n.name === name);
  };

  const calories = getNutrient("Calories");
  const protein = getNutrient("Protein");
  const fat = getNutrient("Fat");
  const carbs = getNutrient("Carbohydrates");

  return (
    <div className="modal-overlay" onClick={() => setSelectedRecipe(null)}>
      <div className="modal-content professional-layout" onClick={(e) => e.stopPropagation()}>
        
        <header className="modal-header">
          <img src={selectedRecipe.image} className="modal-hero-img" alt={selectedRecipe.title} />
          <X className="close-btn" onClick={() => setSelectedRecipe(null)} />
          <div className="header-overlay-content">
            <h2>{selectedRecipe.title}</h2>
            <div className="quick-stats-bar">
              <span><Clock size={16}/> {selectedRecipe.readyInMinutes} mins</span>
              <span><Users size={16}/> {selectedRecipe.servings} Servings</span>
              {calories && <span className="calories-tag"><Flame size={16}/> {Math.round(calories.amount)} kcal</span>}
            </div>
          </div>
        </header>

        <div className="modal-body complex-body">
          <div className="content-grid">
            
            <section className="ingredients-partition">
              <div className="section-title-wrapper">
                <ChefHat size={22} color="#fc8019"/>
                <h4>🥗 Ingredients</h4>
              </div>
              <ul className="professional-ing-list">
                {selectedRecipe.extendedIngredients.map((ing, i) => (
                  <li key={i}>
                    <span className="ing-check"></span>
                    <span className="ing-text">{ing.original}</span>
                  </li>
                ))}
              </ul>
            </section>

            <aside className="steps-nutrition-aside">
              
              <section className="detail-section cooking-steps-partition">
                <h4>👨‍🍳 Cooking Steps</h4>
                <div 
                  className="instructions-render" 
                  dangerouslySetInnerHTML={{ __html: selectedRecipe.instructions || "Cooking steps not available for this recipe." }} 
                />
              </section>

              <section className="detail-section nutrition-summary-partition">
                <div className="section-title-wrapper">
                  <BarChart3 size={22} color="#fc8019"/>
                  <h4>📊 Nutrition Summary</h4>
                </div>
                
                <div className="nutrition-summary-grid">
                  {[protein, fat, carbs].map((nutrient, i) => nutrient && (
                    <div key={i} className="nutri-summary-item">
                      <p>{nutrient.name}</p>
                      <strong>{Math.round(nutrient.amount)} {nutrient.unit}</strong>
                    </div>
                  ))}
                </div>
              </section>

            </aside>
          </div>
        </div>

      </div>
    </div>
  );
};

export default RecipeModal;