import React, { useEffect, useState } from 'react';
import '../styles/ProductSelectionPage.css';

interface Room {
  name: string;
  capacity: number;
  price: number;
  image: string;
}

interface ItemDetail {
  name: string;
  unitCost: number;
  quantity: number;
  totalCost: number;
}

interface ProductSelectionProps {
  onSelectionChange: (items: ItemDetail[]) => void;
}

const rooms: Room[] = [
  {
    name: 'Conference Room',
    capacity: 15,
    price: 1500,
    image: 'https://www.wework.com/ideas/wp-content/uploads/sites/4/2021/08/20201008-199WaterSt-2_fb.jpg?fit=1200%2C675',
  },
  {
    name: 'Auditorium Hall',
    capacity: 200,
    price: 5500,
    image: 'https://www.appliedglobal.com/wp-content/uploads/6-Unique-Considerations-for-AV-Design-in-Your-Auditorium.png',
  },
  {
    name: 'Presentation Room',
    capacity: 50,
    price: 3500,
    image: 'https://www.property.mq.edu.au/__data/assets/image/0007/365029/Senate_room_crop.jpg',
  },
  {
    name: 'Large Meeting Room',
    capacity: 10,
    price: 1000,
    image: 'https://b2869897.smushcdn.com/2869897/wp-content/uploads/2022/11/600-East-Office-Spaces-1.jpg?lossy=1&strip=1&webp=1',
  },
  {
    name: 'Small Meeting Room',
    capacity: 5,
    price: 800,
    image: 'https://www.studioforma.ca/wp-content/uploads/2024/12/0-6.webp',
  }
];

const ProductSelection: React.FC<ProductSelectionProps> = ({ onSelectionChange }) => {
  const [quantities, setQuantities] = useState<number[]>(new Array(rooms.length).fill(0));

  const handleIncrement = (index: number) => {
    const newQuantities = [...quantities];
    newQuantities[index]++;
    setQuantities(newQuantities);
  };

  const handleDecrement = (index: number) => {
    const newQuantities = [...quantities];
    if (newQuantities[index] > 0) newQuantities[index]--;
    setQuantities(newQuantities);
  };

  const totalCost = quantities.reduce((total, qty, i) => total + qty * rooms[i].price, 0);

  useEffect(() => {
    const selectedItems: ItemDetail[] = rooms
      .map((room, i) => ({
        name: room.name,
        unitCost: room.price,
        quantity: quantities[i],
        totalCost: quantities[i] * room.price,
      }))
      .filter(item => item.quantity > 0);

    onSelectionChange(selectedItems);
  }, [quantities, onSelectionChange]);

  return (
    <div className="product-selection-container">
      <section className="venue-section" id="venue">
        <h2 className='title'>Venue Room Selection</h2>
        <div className="room-grid">
          {rooms.map((room, index) => (
            <div key={index} className="room-card">
              <img src={room.image} alt={room.name} />
              <h3>{room.name} (Capacity: {room.capacity})</h3>
              <p>${room.price}</p>
              <div className="quantity-controls">
                <button 
                  onClick={() => handleDecrement(index)}
                  disabled={quantities[index] === 0}
                  className={quantities[index] === 0 ? 'disabled' : ''}
                >
                  -
                </button>
                <span className="quantity-value">{quantities[index]}</span>
                <button onClick={() => handleIncrement(index)}>+</button>
              </div>
            </div>
          ))}
        </div>
        <div className="total-cost">Total Cost: ${totalCost}</div>
      </section>
    </div>
  );
};

export default ProductSelection;