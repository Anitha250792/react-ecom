import { useSelector } from 'react-redux';
import CartItem from '../components/CartItem';

export default function Cart() {
  const cart = useSelector(state => state.cart.items);
  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  if (!cart.length) return <p>Your cart is empty</p>;

  return (
    <div>
      {cart.map(item => <CartItem key={item.id} item={item} />)}
      <h3>Total: ${total.toFixed(2)}</h3>
    </div>
  );
}
