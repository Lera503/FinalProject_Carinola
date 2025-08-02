import React, { useEffect, useState } from 'react';
import '../styles/AddOnsPage.css';

interface AddOnItem {
  id: number;
  name: string;
  price: number;
  image: string;
}

interface ItemDetail {
  name: string;
  unitCost: number;
  quantity: number;
  totalCost: number;
}

interface AddOnsProps {
  onSelectionChange: (items: ItemDetail[]) => void;
}

const addOns: AddOnItem[] = [
  {
    id: 1,
    name: 'Projectors',
    price: 200,
    image: 'https://cdn.thewirecutter.com/wp-content/media/2022/05/4k-projector-2048px-5033.jpg',
  },
  {
    id: 2,
    name: 'Speaker',
    price: 35,
    image: 'https://jblstore.com.ph/cdn/shop/files/JBLStage240BWhite.Front.png?v=1752194445',
  },
  {
    id: 3,
    name: 'Microphones',
    price: 45,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxKiU4CTIqUqzqedfTGgjKjD6sVfus6SFQC7t2rFBCeq4A2ROQCUSrrwEkxVvMRVgCTi8&usqp=CAU',
  },
  {
    id: 4,
    name: 'Whiteboards',
    price: 80,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgeZlyhO4oH5I5vsh_8ReiwZQUlEFFq2vx1A&s',
  },
  {
    id: 5,
    name: 'Signage',
    price: 80,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9uIox39oneRt51nmy79P_1WBk-4n7mW_VdA&s',
  },
];

const AddOnsPage: React.FC<AddOnsProps> = ({ onSelectionChange }) => {
  const [quantities, setQuantities] = useState<number[]>(Array(addOns.length).fill(0));

  const increment = (index: number) => {
    const newQuantities = [...quantities];
    newQuantities[index]++;
    setQuantities(newQuantities);
  };

  const decrement = (index: number) => {
    const newQuantities = [...quantities];
    if (newQuantities[index] > 0) newQuantities[index]--;
    setQuantities(newQuantities);
  };

  const totalCost = quantities.reduce((total, qty, i) => total + qty * addOns[i].price, 0);

  useEffect(() => {
    const selectedItems: ItemDetail[] = addOns
      .map((item, i) => ({
        name: item.name,
        unitCost: item.price,
        quantity: quantities[i],
        totalCost: quantities[i] * item.price,
      }))
      .filter(item => item.quantity > 0);

    onSelectionChange(selectedItems);
  }, [quantities, onSelectionChange]);

  return (
    <div className="addons-container">
      <h2 className="title">Add-ons Selection</h2>

      <div className="addons-grid">
        {addOns.map((item, index) => (
          <div key={item.id} className="addon-card">
            <img
              src={item.image}
              alt={item.name}
              className="addon-image"
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://via.placeholder.com/150';
              }}
            />
            <h3>{item.name}</h3>
            <p>${item.price}</p>

            <div className="quantity-controls">
                <button 
                  onClick={() => decrement(index)}
                  disabled={quantities[index] === 0}
                  className={quantities[index] === 0 ? 'disabled' : ''}>
                  -
                </button>
                <span className="quantity-value">{quantities[index]}</span>
                <button onClick={() => increment(index)}>+</button>
              </div>
          </div>
        ))}
      </div>

      <div className="total-cost">Total Cost: ${totalCost}</div>
    </div>
  );
};

export default AddOnsPage;
