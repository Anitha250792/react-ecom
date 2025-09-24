import { useState } from 'react';

export default function Checkout() {
  const [form, setForm] = useState({ name: '', address: '', card: '' });
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.address || !form.card) return alert('All fields required');
    setSuccess(true);
  };

  if (success) return <h2>Order placed successfully!</h2>;

  return (
    <form className="checkout-form" onSubmit={handleSubmit}>
      <input type="text" name="name" placeholder="Name" value={form.name} onChange={handleChange} />
      <input type="text" name="address" placeholder="Address" value={form.address} onChange={handleChange} />
      <input type="text" name="card" placeholder="Card Number" value={form.card} onChange={handleChange} />
      <button type="submit">Place Order</button>
    </form>
  );
}
