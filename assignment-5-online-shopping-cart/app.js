
function App() {
  const [cart, setCart] = React.useState([]);
  const [message, setMessage] = React.useState("");

  function addToCart(product) {
    setCart(previousCart => {
      const existingItem = previousCart.find(
        item => item.id === product.id
      );

      if (existingItem) {
        return previousCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previousCart, { ...product, quantity: 1 }];
    });

    setMessage(product.name + " added to cart.");
  }

  function increaseQuantity(id) {
    setCart(previousCart =>
      previousCart.map(item =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );

    setMessage("Cart quantity updated.");
  }

  function decreaseQuantity(id) {
    setCart(previousCart =>
      previousCart
        .map(item =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter(item => item.quantity > 0)
    );

    setMessage("Cart quantity updated.");
  }

  function removeItem(id) {
    setCart(previousCart =>
      previousCart.filter(item => item.id !== id)
    );

    setMessage("Product removed from cart.");
  }

  function checkout() {
    if (cart.length === 0) {
      setMessage("Your cart is empty. Add a product first.");
      return;
    }

    setMessage("Order placed successfully! Thank you for shopping.");

    setCart([]);
  }

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <>
      <header>
        <h1>🛍️ ShopEasy</h1>

        <div className="cart-count">
          🛒 Cart: {totalItems}
        </div>
      </header>

      <main className="container">
        <section className="intro">
          <h2>Online Shopping Store</h2>
          <p>Explore our products and add your favourites to the cart.</p>
        </section>

        <div className="layout">
          <section className="products">
            {products.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onAdd={addToCart}
              />
            ))}
          </section>

          <aside className="cart">
            <h2>🛒 Shopping Cart</h2>

            {cart.length === 0 ? (
              <p className="empty">Your cart is currently empty.</p>
            ) : (
              cart.map(item => (
                <CartItem
                  key={item.id}
                  item={item}
                  onIncrease={increaseQuantity}
                  onDecrease={decreaseQuantity}
                  onRemove={removeItem}
                />
              ))
            )}

            <div className="total">
              <span>Total:</span>
              <span>₹{totalPrice.toLocaleString("en-IN")}</span>
            </div>

            <button className="checkout" onClick={checkout}>
              Checkout
            </button>

            {message && (
              <div className="message" role="status">
                {message}
              </div>
            )}
          </aside>
        </div>
      </main>

      <footer>
        <p>© 2026 ShopEasy | Online Shopping Cart</p>
      </footer>
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
