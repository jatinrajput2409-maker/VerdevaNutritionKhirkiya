import React, { useState } from 'react';
import { BiTime, BiRestaurant, BiBookOpen, BiX, BiCheck } from 'react-icons/bi';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import { recipes } from '../../data/recipes';
import './Recipes.css';

const Recipes = () => {
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  return (
    <div className="recipes-page">
      {/* Hero Banner */}
      <section className="recipes-hero-banner">
        <div className="container">
          <SectionTitle
            badge="DELICIOUS & NUTRITIOUS"
            title="Sprouted Plant Protein Recipes"
            subtitle="Chef-crafted smoothies, porridge bowls, pancakes, and desserts made effortlessly with Verdeva powders."
          />
        </div>
      </section>

      {/* Recipe Grid */}
      <section className="section-padding bg-light pt-0">
        <div className="container">
          <div className="row g-4">
            {recipes.map((recipe) => (
              <div key={recipe.id} className="col-md-6 col-lg-4" data-aos="fade-up">
                <div className="recipe-card">
                  <div className="recipe-img-box">
                    <img src={recipe.image} alt={recipe.title} className="recipe-img" loading="lazy" />
                    <span className="recipe-meta-badge">⚡ {recipe.proteinPerServing} Protein</span>
                  </div>

                  <div className="p-4 d-flex flex-column flex-grow-1">
                    <span className="badge bg-success-subtle text-success small fw-bold mb-2 align-self-start">
                      {recipe.category}
                    </span>
                    <h3 className="h5 fw-bold mb-2 text-dark">{recipe.title}</h3>
                    <p className="small text-muted mb-3 text-truncate-2">{recipe.description}</p>

                    <div className="d-flex align-items-center gap-3 small text-muted mb-4 mt-auto">
                      <div><BiTime /> {recipe.prepTime}</div>
                      <div><BiRestaurant /> {recipe.servings} Servings</div>
                      <div className="ms-auto text-success fw-bold">{recipe.difficulty}</div>
                    </div>

                    <button
                      className="btn btn-verdeva-outline w-100 justify-content-center"
                      onClick={() => setSelectedRecipe(recipe)}
                    >
                      <BiBookOpen /> View Full Recipe
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recipe Modal Drawer */}
      {selectedRecipe && (
        <div className="modal show d-block tab-modal-backdrop" style={{ background: 'rgba(0,0,0,0.6)', zIndex: 1060 }}>
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content border-0 rounded-4 overflow-hidden shadow-lg">
              <div className="modal-header bg-success text-white">
                <h5 className="modal-title fw-bold">{selectedRecipe.title}</h5>
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  onClick={() => setSelectedRecipe(null)}
                ></button>
              </div>

              <div className="modal-body p-4">
                <div className="row g-4 mb-4">
                  <div className="col-md-5">
                    <img src={selectedRecipe.image} alt={selectedRecipe.title} className="img-fluid rounded-3" />
                  </div>
                  <div className="col-md-7">
                    <span className="badge bg-success-subtle text-success mb-2">{selectedRecipe.category}</span>
                    <p className="text-muted">{selectedRecipe.description}</p>
                    <div className="d-flex gap-3 small fw-bold">
                      <div>⏱️ Prep: {selectedRecipe.prepTime}</div>
                      <div>⚡ Protein: {selectedRecipe.proteinPerServing}</div>
                      <div>🔥 Calories: {selectedRecipe.calories}</div>
                    </div>
                  </div>
                </div>

                <h4 className="h6 fw-bold text-success mb-2">Ingredients Needed:</h4>
                <ul className="mb-4 small">
                  {selectedRecipe.ingredients.map((ing, i) => (
                    <li key={i} className="mb-1">{ing}</li>
                  ))}
                </ul>

                <h4 className="h6 fw-bold text-success mb-2">Preparation Instructions:</h4>
                <ol className="small">
                  {selectedRecipe.instructions.map((step, i) => (
                    <li key={i} className="mb-2">{step}</li>
                  ))}
                </ol>
              </div>

              <div className="modal-footer bg-light">
                <button className="btn btn-secondary rounded-pill" onClick={() => setSelectedRecipe(null)}>
                  Close Recipe
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Recipes;
