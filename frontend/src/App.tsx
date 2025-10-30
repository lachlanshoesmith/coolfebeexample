import { useState } from 'react';
import './App.css';

function App() {
  const [password, setPassword] = useState('');
  const [yourOrder, setYourOrder] = useState('');
  return (
    <>
      <h1>Fried brothers fanpage</h1>
      <input
        type="password"
        name="password"
        placeholder="Fried Brothers Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button
        onClick={() => {
          fetch('http://localhost:3000/order', {
            method: 'GET',
            headers: {
              password,
            },
          })
            .then((res) => res.json())
            .then((t) => {
              if (t.error) {
                console.error(t.error);
              } else {
                for (const item of t.order) {
                  console.log(item);
                }
              }
            });
        }}
      >
        Find out my Fried Brothers order
      </button>

      <input
        type="text"
        placeholder="Your order"
        value={yourOrder}
        onChange={(e) => setYourOrder(e.target.value)}
      />
      <button
        onClick={() => {
          fetch('http://localhost:3000/order', {
            method: 'POST',
            headers: {
              Accept: 'application/json',
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              order: yourOrder,
            }),
          })
            .then((res) => res.json())
            .then((json) => {
              console.log(json);
            });
        }}
      >
        Send your order
      </button>
    </>
  );
}

export default App;
