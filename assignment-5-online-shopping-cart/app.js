const { createContext, useContext, useReducer, useState } = React;

const CartContext = createContext();

const GST_RATE = 0.18;
const COUPONS = { SAVE10: 10, FARM20: 20, WELCOME5: 5 };

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD": {
      const exists = state.find((i) => i.id === action.product.id);
      if (exists) {
        return state.map((i) =>
          i.id === action.product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...state, { ...action.product, quantity: 1 }];
    }
    case "INCREASE":
      return state.map((i) =>
        i.id === action.id ? { ...i, quantity: i.quantity + 1 } : i
      );
    case "DECREASE":
      return state
        .map((i) => (i.id === action.id ? { ...i, quantity: i.quantity - 1 } : i))
        .filter((i) => i.quantity > 0);
    case "REMOVE":
      return state.filter((i) => i.id !== action.id);
    case "CLEAR":
      return [];
    default:
      return state;
  }
}

function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, []);
  return (
    <CartContext.Provider value={{ cart, dispatch }}>
      {children}
    </CartContext.Provider>
  );
}

function App() {
  const { cart, dispatch } = useContext(CartContext);
  const [couponInput, setCouponInput] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);
  const [couponMessage, setCouponMessage] = useState("");
  const [orderMessage, setOrderMessage] = useState("");

  const totalItems = cart.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const discount = (subtotal * discountPercent) / 100;
  const afterDiscount = subtotal - discount;
  const gst = afterDiscount * GST_RATE;
  const grandTotal = afterDiscount + gst;

  const money = (n) =>
    "₹" + n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const applyCoupon = () => {
    const code = couponInput.trim().toUpperCase();
    if (!code) {
      setCouponMessage("Enter a coupon code.");
      return;
    }
    if (COUPONS[code]) {
      setDiscountPercent(COUPONS[code]);
      setCouponMessage(`Coupon ${code} applied: ${COUPONS[code]}% off.`);
    } else {
      setDiscountPercent(0);
      setCouponMessage("Invalid coupon code.");
    }
  };

  const checkout = () => {
    setOrderMessage(`Order placed! Total paid: ${money(grandTotal)}. Thank you for shopping.`);
    dispatch({ type: "CLEAR" });
    setDiscountPercent(0);
    setCouponInput("");
    setCouponMessage("");
  };

  return (
    <div className="container">
      <h1>🛒 Online Shopping Cart</h1>

      <div className="layout">
        <section className="products-section">
          <h2>Products</h2>
          <div className="product-grid">
            {products.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onAdd={(product) => {
                  setOrderMessage("");
                  dispatch({ type: "ADD", product });
                }}
              />
            ))}
          </div>
        </section>

        <section className="cart-section">
          <h2>Your Cart ({totalItems} items)</h2>

          {orderMessage && <p className="order-message">{orderMessage}</p>}

          {cart.length === 0 ? (
            <p className="empty-cart">Your cart is empty. Add a product to begin.</p>
          ) : (
            <>
              {cart.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  onIncrease={(id) => dispatch({ type: "INCREASE", id })}
                  onDecrease={(id) => dispatch({ type: "DECREASE", id })}
                  onRemove={(id) => dispatch({ type: "REMOVE", id })}
                />
              ))}

              <div className="coupon-box">
                <input
                  type="text"
                  placeholder="Coupon code (try SAVE10)"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                />
                <button onClick={applyCoupon}>Apply</button>
              </div>
              {couponMessage && <p className="coupon-message">{couponMessage}</p>}

              <div className="summary">
                <p>Subtotal: <strong>{money(subtotal)}</strong></p>
                {discountPercent > 0 && (
                  <p>Discount ({discountPercent}%): <strong>-{money(discount)}</strong></p>
                )}
                <p>GST (18%): <strong>{money(gst)}</strong></p>
                <h3>Grand Total: {money(grandTotal)}</h3>
              </div>

              <button className="checkout-button" onClick={checkout}>
                Place Order
              </button>
            </>
          )}
        </section>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <CartProvider>
    <App />
  </CartProvider>
);
