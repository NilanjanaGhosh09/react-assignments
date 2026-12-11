
const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    description: "Comfortable headphones with clear sound.",
    price: 1499,
    icon: "🎧"
  },
  {
    id: 2,
    name: "Smart Watch",
    description: "Stylish watch for everyday use.",
    price: 2299,
    icon: "⌚"
  },
  {
    id: 3,
    name: "Running Shoes",
    description: "Lightweight shoes for daily activities.",
    price: 1899,
    icon: "👟"
  },
  {
    id: 4,
    name: "Backpack",
    description: "Spacious backpack for school and travel.",
    price: 999,
    icon: "🎒"
  },
  {
    id: 5,
    name: "Bluetooth Speaker",
    description: "Portable speaker with powerful sound.",
    price: 1299,
    icon: "🔊"
  },
  {
    id: 6,
    name: "Sunglasses",
    description: "Modern sunglasses for outdoor use.",
    price: 799,
    icon: "🕶️"
  }
];

function ProductCard({ product, onAdd }) {
  return (
    <div className="product-card">
      <div className="product-icon">{product.icon}</div>

      <h3>{product.name}</h3>

      <p>{product.description}</p>

      <div className="product-bottom">
        <span className="price">
          ₹{product.price.toLocaleString("en-IN")}
        </span>

        <button onClick={() => onAdd(product)}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}

function CartItem({ item, onIncrease, onDecrease, onRemove }) {
  return (
    <div className="cart-item">
      <div className="cart-item-top">
        <span>{item.name}</span>
        <span>₹{(item.price * item.quantity).toLocaleString("en-IN")}</span>
      </div>

      <div className="cart-item-controls">
        <button onClick={() => onDecrease(item.id)}>-</button>

        <span>{item.quantity}</span>

        <button onClick={() => onIncrease(item.id)}>+</button>

        <button
          className="remove-button"
          onClick={() => onRemove(item.id)}
        >
          Remove
        </button>
      </div>
    </div>
  );
}
