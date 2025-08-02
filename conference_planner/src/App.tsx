import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import ProductSelection from './components/ProductSelectionPage';
import AddOns from './components/AddOnsPage';
import MealSelection from './components/MealSelectionPage';
import ShowDetails from './components/ModalSummary';

interface ItemDetail {
  name: string;
  unitCost: number;
  quantity: number | string;
  totalCost: number;
}

const App: React.FC = () => {
  const [page, setPage] = useState<'landing' | 'product'>('landing');
  const [showPopup, setShowPopup] = useState(false);

  const [productItems, setProductItems] = useState<ItemDetail[]>([]);
  const [addOnItems, setAddOnItems] = useState<ItemDetail[]>([]);
  const [mealItems, setMealItems] = useState<ItemDetail[]>([]);

  const items = [...productItems, ...addOnItems, ...mealItems];
  const total = items.reduce((acc, item) => acc + item.totalCost, 0);

  const handleVenueClick = () => {
    document.getElementById("venue")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleAddOnsClick = () => {
    document.getElementById("addons")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleMealsClick = () => {
    document.getElementById("meals")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {page === 'landing' ? (
        <LandingPage onGetStarted={() => setPage('product')} />
      ) : (
        <>
          <header className="navbar">
            <h2>Conference Expense Planner</h2>

            <nav className="nav-links">
              <button onClick={handleVenueClick}>Venue</button>
              <button onClick={handleAddOnsClick}>Add-ons</button>
              <button onClick={handleMealsClick}>Meals</button>
            </nav>

            <nav>
              <button 
                onClick={() => setShowPopup(true)} 
                className="show-details-button"
                disabled={items.length === 0}
              >
                Show Details
              </button>
            </nav>
          </header>

          <div id="venue">
            <ProductSelection onSelectionChange={setProductItems} />
          </div>
          <div id="addons">
            <AddOns onSelectionChange={setAddOnItems} />
          </div>
          <div id="meals">
            <MealSelection onSelectionChange={setMealItems} />
          </div>
        </>
      )}

      {showPopup && (
        <ShowDetails onClose={() => setShowPopup(false)} items={items} totalCost={total} />
      )}
    </>
  );
};

export default App;