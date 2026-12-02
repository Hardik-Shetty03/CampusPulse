
import { useMemo, useState } from "react";
import "./SmartCanteen.css";

const menuItems = [
  { id: 1, name: "Masala Dosa", category: "Breakfast", price: 45, emoji: "🥞", description: "Crispy dosa with potato masala" },
  { id: 2, name: "Idli Sambar", category: "Breakfast", price: 35, emoji: "🍛", description: "Soft idlis with hot sambar" },
  { id: 3, name: "Veg Fried Rice", category: "Lunch", price: 70, emoji: "🍚", description: "Fresh vegetables and fried rice" },
  { id: 4, name: "Paneer Rice", category: "Lunch", price: 85, emoji: "🥘", description: "Rice with delicious paneer masala" },
  { id: 5, name: "Veg Sandwich", category: "Snacks", price: 40, emoji: "🥪", description: "Grilled vegetable sandwich" },
  { id: 6, name: "French Fries", category: "Snacks", price: 50, emoji: "🍟", description: "Crispy golden potato fries" },
  { id: 7, name: "Cold Coffee", category: "Drinks", price: 45, emoji: "🥤", description: "Chilled creamy cold coffee" },
  { id: 8, name: "Fresh Lime Juice", category: "Drinks", price: 30, emoji: "🍹", description: "Fresh lime with mint" },
];

const categories = ["All", "Breakfast", "Lunch", "Snacks", "Drinks"];

function SmartCanteen() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [activeTab, setActiveTab] = useState("menu");

  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      const matchesCategory =
        activeCategory === "All" || item.category === activeCategory;
      const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const addToCart = (item) => {
    setCart((current) => {
      const existing = current.find((cartItem) => cartItem.id === item.id);

      if (existing) {
        return current.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }

      return [...current, { ...item, quantity: 1 }];
    });
  };

  const updateQuantity = (id, change) => {
    setCart((current) =>
      current
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const placeOrder = () => {
    if (!cart.length) return;

    const newOrder = {
      id: `ORD-${Date.now().toString().slice(-6)}`,
      items: cart,
      total,
      status: "Order Placed",
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setOrders((current) => [newOrder, ...current]);
    setCart([]);
    setActiveTab("orders");
  };

  return (
    <div className="canteen-page">
      <div className="canteen-header">
        <div>
          <p className="canteen-eyebrow">CAMPUS FOOD SERVICES</p>
          <h1>Smart Canteen 🍽️</h1>
          <p className="canteen-subtitle">
            Explore the menu, order your favourites and skip the queue.
          </p>
        </div>
        <div className="canteen-demo-label">DEMO MENU</div>
      </div>

      <div className="canteen-tabs">
        <button
          className={activeTab === "menu" ? "active" : ""}
          onClick={() => setActiveTab("menu")}
        >
          🍴 Menu
        </button>
        <button
          className={activeTab === "cart" ? "active" : ""}
          onClick={() => setActiveTab("cart")}
        >
          🛒 Cart ({cartCount})
        </button>
        <button
          className={activeTab === "orders" ? "active" : ""}
          onClick={() => setActiveTab("orders")}
        >
          📦 My Orders ({orders.length})
        </button>
      </div>

      {activeTab === "menu" && (
        <>
          <div className="canteen-toolbar">
            <input
              type="text"
              placeholder="Search food items..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <div className="canteen-categories">
              {categories.map((category) => (
                <button
                  key={category}
                  className={activeCategory === category ? "selected" : ""}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="canteen-menu-grid">
            {filteredItems.map((item) => (
              <div className="canteen-food-card" key={item.id}>
                <div className="canteen-food-image">{item.emoji}</div>
                <div className="canteen-food-content">
                  <span className="canteen-food-category">{item.category}</span>
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                  <div className="canteen-food-bottom">
                    <strong>₹{item.price}</strong>
                    <button onClick={() => addToCart(item)}>+ Add</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="canteen-empty">No food items found.</div>
          )}
        </>
      )}

      {activeTab === "cart" && (
        <div className="canteen-cart-panel">
          <h2>Your Cart</h2>

          {cart.length === 0 ? (
            <div className="canteen-empty">
              Your cart is empty. Add something delicious! 🍕
            </div>
          ) : (
            <>
              {cart.map((item) => (
                <div className="canteen-cart-item" key={item.id}>
                  <span className="canteen-cart-emoji">{item.emoji}</span>
                  <div className="canteen-cart-info">
                    <h3>{item.name}</h3>
                    <p>₹{item.price} each</p>
                  </div>
                  <div className="canteen-quantity">
                    <button onClick={() => updateQuantity(item.id, -1)}>−</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                  </div>
                  <strong>₹{item.price * item.quantity}</strong>
                </div>
              ))}

              <div className="canteen-cart-total">
                <span>Total Amount</span>
                <strong>₹{total}</strong>
              </div>
              <button className="canteen-checkout" onClick={placeOrder}>
                Place Order · ₹{total}
              </button>
            </>
          )}
        </div>
      )}

      {activeTab === "orders" && (
        <div className="canteen-orders-panel">
          <h2>My Orders</h2>

          {orders.length === 0 ? (
            <div className="canteen-empty">
              No orders yet. Your placed orders will appear here.
            </div>
          ) : (
            orders.map((order) => (
              <div className="canteen-order-card" key={order.id}>
                <div className="canteen-order-top">
                  <div>
                    <h3>{order.id}</h3>
                    <p>Ordered at {order.time}</p>
                  </div>
                  <span className="canteen-order-status">{order.status}</span>
                </div>
                <p>
                  {order.items
                    .map((item) => `${item.name} × ${item.quantity}`)
                    .join(", ")}
                </p>
                <strong>Total: ₹{order.total}</strong>
              </div>
            ))
          )}
        </div>
      )}

      <p className="canteen-disclaimer">
        Demo mode · Menu, prices and orders are sample data. Orders are not sent
        to the actual canteen yet.
      </p>
    </div>
  );
}

export default SmartCanteen;
