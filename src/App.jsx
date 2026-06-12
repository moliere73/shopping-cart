import { useState } from "react";

const products = [
  { id: 1, name: "Mechanical Keyboard", price: 89.99, category: "Electronics", stock: 5 },
  { id: 2, name: "Desk Lamp", price: 34.99, category: "Office", stock: 0 },
  { id: 3, name: "Notebook (3-pack)", price: 12.49, category: "Office", stock: 12 },
  { id: 4, name: "USB-C Hub", price: 49.99, category: "Electronics", stock: 3 },
  { id: 5, name: "Ergonomic Mouse", price: 59.99, category: "Electronics", stock: 7 }
];

const discountCodes = [
  { code: "SAVE10", type: "percentage", value: 10 },
  { code: "FLAT5", type: "fixed", value: 5 },
  { code: "HALFOFF", type: "percentage", value: 50 }
];

export default function App() {
  const [cart, setCart] = useState([]);
  const [code, setCode] = useState("");
  const [discount, setDiscount] = useState(null);

  // Add item
  const addToCart = (product) => {
    setCart((prev) => {
      const found = prev.find((p) => p.id === product.id);

      if (found) {
        return prev.map((p) =>
          p.id === product.id ? { ...p, qty: p.qty + 1 } : p
        );
      }

      return [...prev, { ...product, qty: 1 }];
    });
  };

  // Update qty
  const updateQty = (id, qty) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((p) => p.id !== id));
      return;
    }

    setCart((prev) =>
      prev.map((p) => (p.id === id ? { ...p, qty } : p))
    );
  };

  // Subtotal
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  // Apply discount
  const applyDiscount = () => {
    const found = discountCodes.find(
      (d) => d.code === code.toUpperCase()
    );
    setDiscount(found || null);
    setCode("");
  };

  // Discount calculation
  const discountAmount = () => {
    if (!discount) return 0;

    if (discount.type === "fixed") {
      return discount.value;
    }

    return (subtotal * discount.value) / 100;
  };

  const total = Math.max(subtotal - discountAmount(), 0);

  return (
    <div style={{ display: "flex", gap: 40, padding: 20 }}>
      
      {/* PRODUCTS */}
      <div>
        <h2>Products</h2>

        {products.map((p) => (
          <div key={p.id} style={{ marginBottom: 12 }}>
            <strong>{p.name}</strong>
            <div>${p.price}</div>
            <div>{p.category}</div>

            <button
              disabled={p.stock === 0}
              onClick={() => addToCart(p)}
            >
              {p.stock === 0 ? "Out of Stock" : "Add to Cart"}
            </button>
          </div>
        ))}
      </div>

      {/* CART */}
      <div>
        <h2>Cart</h2>

        {cart.length === 0 && <p>Cart is empty</p>}

        {cart.map((item) => (
          <div key={item.id} style={{ marginBottom: 10 }}>
            <strong>{item.name}</strong>
            <div>${item.price}</div>

            <button onClick={() => updateQty(item.id, item.qty - 1)}>
              -
            </button>

            <span style={{ margin: "0 10px" }}>{item.qty}</span>

            <button onClick={() => updateQty(item.id, item.qty + 1)}>
              +
            </button>
          </div>
        ))}

        <hr />

        <p>Subtotal: ${subtotal.toFixed(2)}</p>
        <p>Total: ${total.toFixed(2)}</p>

        {/* DISCOUNT */}
        <input
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Enter code"
        />
        <button onClick={applyDiscount}>Apply</button>

        {discount && <p>Applied: {discount.code}</p>}
      </div>
    </div>
  );
}