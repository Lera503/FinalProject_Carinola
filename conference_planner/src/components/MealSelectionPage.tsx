import React, { useEffect, useState } from 'react';
import '../styles/MealSelectionPage.css';

interface MealOption {
  id: number;
  name: string;
  price: number;
}

interface ItemDetail {
  name: string;
  unitCost: number;
  quantity: number;
  totalCost: number;
}

interface MealSelectionProps {
  onSelectionChange: (items: ItemDetail[]) => void;
}

const mealOptions: MealOption[] = [
  { id: 1, name: 'Breakfast', price: 50 },
  { id: 2, name: 'Lunch', price: 65 },
  { id: 3, name: 'Dinner', price: 70 },
  { id: 4, name: 'High Tea', price: 25 },
];

const MealSelectionPage: React.FC<MealSelectionProps> = ({ onSelectionChange }) => {
  const [selectedMeals, setSelectedMeals] = useState<{ [key: string]: boolean }>({});
  const [numPeople, setNumPeople] = useState<number>(0);

  const handleCheckboxChange = (mealName: string) => {
    setSelectedMeals((prev) => ({
      ...prev,
      [mealName]: !prev[mealName],
    }));
  };

  const handlePeopleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value;
    const parsedValue = parseInt(rawValue);

    if (!isNaN(parsedValue) && parsedValue > 0) {
      setNumPeople(parsedValue);
    } else if (rawValue === '') {
      setNumPeople(0);
    }
  };

  useEffect(() => {
    const selectedItems: ItemDetail[] = mealOptions
      .filter((meal) => selectedMeals[meal.name])
      .map((meal) => ({
        name: meal.name,
        unitCost: meal.price,
        quantity: numPeople,
        totalCost: meal.price * numPeople,
      }));

    onSelectionChange(selectedItems);
  }, [selectedMeals, numPeople, onSelectionChange]);

  const totalCost = mealOptions.reduce((total, meal) => {
    return selectedMeals[meal.name] ? total + meal.price * numPeople : total;
  }, 0);

  return (
    <div className="meal-container">
      <h2 className="title">Meals Selection</h2>

      <div className="people-select">
        <label htmlFor="people">Number of People:</label>
        <input
          id="people"
          type="number"
          min="1"
          value={numPeople || ''}
          onChange={handlePeopleChange}
          className="people-input"
          placeholder=""
        />
      </div>

      <div className="meal-options">
        {mealOptions.map((meal) => (
          <div key={meal.id} className="meal-item">
            <input
              type="checkbox"
              id={meal.name}
              checked={!!selectedMeals[meal.name]}
              onChange={() => handleCheckboxChange(meal.name)}/>
            <label htmlFor={meal.name}>
              {meal.name} <div className="price">${meal.price}</div>
            </label>
          </div>
        ))}
      </div>

      <div className="total-cost">Total Cost: ${totalCost}</div>
    </div>
  );
};

export default MealSelectionPage;
