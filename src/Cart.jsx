import { CartContext } from "./CartContext";
import { useContext } from "react";

function Cart() {
  const { cartItems, removeFromCart } = useContext(CartContext);
  return (
    <div>
      <h2>Cart</h2>
      <ul>
        {cartItems.map((item) => (
          <li key={item.id}>
            {item.name} - ${item.price}
            <button onClick={() => removeFromCart(item)}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Cart;
