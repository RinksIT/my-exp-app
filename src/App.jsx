import { useState } from "react";
import "./App.css";
import { CartContext } from "./CartContext";
import ProductList from "./ProductList";
import Cart from "./Cart";

function App() {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (item) => {
    setCartItems((prev) => [...prev, item]);
  };

  const removeFromCart = (item) => {
    setCartItems((prev) => prev.filter((itm) => itm.id !== item.id));
  };

  return (
    <>
      <div>Welcome to EXp application</div>
      <CartContext.Provider value={{ cartItems, addToCart, removeFromCart }}>
        <ProductList> </ProductList>
        <Cart> </Cart>
      </CartContext.Provider>
    </>
  );
}

export default App;
