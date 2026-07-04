import { useState } from "react";
import { products } from "./data/products";
import "./App.css";

function App() {
  const [page, setPage] = useState("home");
  const [cart, setCart] = useState([]);
  const [checkoutStep, setCheckoutStep] = useState(1);
  const [orderCompleted, setOrderCompleted] = useState(false);
  const [cartMessage, setCartMessage] = useState("");

  const [filters, setFilters] = useState({
    category: "All",
    brand: "All",
    color: "All",
    price: "All",
    size: "All",
    sale: "All"
  });

  const [surveySubmitted, setSurveySubmitted] = useState(false);

  function updateFilter(name, value) {
    setFilters({
      ...filters,
      [name]: value
    });
  }

  function clearFilters() {
    setFilters({
      category: "All",
      brand: "All",
      color: "All",
      price: "All",
      size: "All",
      sale: "All"
    });
  }

  function addToCart(product) {
    setCart((prevCart) => [...prevCart, product]);

    setCartMessage(`${product.name} added to cart!`);

    setTimeout(() => {
      setCartMessage("");
    }, 2500);
  }

  function removeFromCart(id) {
    setCart(cart.filter((item, index) => index !== id));
  }

  function cartTotal() {
    return cart.reduce((sum, item) => sum + item.price, 0).toFixed(2);
  }

  const filteredProducts = products.filter((product) => {
    const matchCategory =
      filters.category === "All" || product.category === filters.category;

    const matchBrand =
      filters.brand === "All" || product.brand === filters.brand;

    const matchColor =
      filters.color === "All" || product.color === filters.color;

    const matchSize =
      filters.size === "All" || product.sizes.includes(Number(filters.size));

    const matchSale =
      filters.sale === "All" ||
      (filters.sale === "On Sale" && product.sale === true) ||
      (filters.sale === "Regular Price" && product.sale === false);

    const matchPrice =
      filters.price === "All" ||
      (filters.price === "Under 100" && product.price < 100) ||
      (filters.price === "100 to 150" &&
        product.price >= 100 &&
        product.price <= 150) ||
      (filters.price === "Over 150" && product.price > 150);

    return (
      matchCategory &&
      matchBrand &&
      matchColor &&
      matchSize &&
      matchSale &&
      matchPrice
    );
  });

  return (
    <div className="app">
      <nav className="navbar">
        <div className="logo" onClick={() => setPage("home")}>
          UrbanStep
        </div>

        <div className="nav-links">
          <button onClick={() => setPage("home")}>Home</button>
          <button onClick={() => setPage("products")}>Products</button>
          <button onClick={() => setPage("survey")}>Survey</button>
          <button onClick={() => setPage("cart")}>Cart ({cart.length})</button>
        </div>
      </nav>

      {cartMessage && (
        <div className="cart-toast">
          {cartMessage}
        </div>
      )}

      {page === "home" && (
        <HomePage setPage={setPage} />
      )}

      {page === "products" && (
        <ProductsPage
          filters={filters}
          updateFilter={updateFilter}
          clearFilters={clearFilters}
          filteredProducts={filteredProducts}
          addToCart={addToCart}
          cartMessage={cartMessage}
        />
      )}

      {page === "cart" && (
        <CartPage
          cart={cart}
          removeFromCart={removeFromCart}
          cartTotal={cartTotal}
          setPage={setPage}
          setCheckoutStep={setCheckoutStep}
          cartMessage={cartMessage}
        />
      )}

      {page === "checkout" && (
        <CheckoutPage
          checkoutStep={checkoutStep}
          setCheckoutStep={setCheckoutStep}
          cart={cart}
          cartTotal={cartTotal}
          setOrderCompleted={setOrderCompleted}
          setPage={setPage}
        />
      )}

      {page === "confirmation" && (
        <ConfirmationPage
          cartTotal={cartTotal}
          setPage={setPage}
          orderCompleted={orderCompleted}
        />
      )}

      {page === "survey" && (
        <SurveyPage
          surveySubmitted={surveySubmitted}
          setSurveySubmitted={setSurveySubmitted}
        />
      )}

      <footer className="footer">
        <p>UrbanStep © 2026 | Comfortable sneakers for everyday movement.</p>
      </footer>
    </div>
  );
}

function HomePage({ setPage }) {
  return (
    <main>
      <section className="hero">
        <div className="hero-main">
          <div className="hero-text">
            <p className="tag">Student deals available now</p>
            <h1>Step into comfort.</h1>
            <p>
              Find running, casual, and everyday sneakers made for school, work,
              and city life.
            </p>

            <div className="hero-buttons">
              <button className="primary-btn" onClick={() => setPage("products")}>
                Shop Now
              </button>
              <button className="secondary-btn" onClick={() => setPage("products")}>
                View Deals
              </button>
            </div>
          </div>

          <div className="hero-card deal-card">
            <img src="/images/deal-shoe.jpg" alt="Sneakers on sale" />
            <div className="deal-overlay">
              <h2>Save up to 30%</h2>
              <p>Limited-time deals on selected sneakers.</p>
            </div>
          </div>
        </div>

        <div className="hero-features">
          <div className="hero-feature-card">
            <h3>Comfort First</h3>
            <p>Soft cushioning and breathable materials for long days.</p>
          </div>

          <div className="hero-feature-card">
            <h3>Easy Search</h3>
            <p>Filter by brand, category, color, size, and price.</p>
          </div>

          <div className="hero-feature-card">
            <h3>Simple Checkout</h3>
            <p>Clear steps from cart to confirmation.</p>
          </div>
        </div>
      </section>
    </main>
  );
}

function ProductsPage({
  filters,
  updateFilter,
  clearFilters,
  filteredProducts,
  addToCart,
  cartMessage
}) {
  return (
    <main className="products-page">
      <aside className="filters">
        <h2>Find your shoes</h2>
        <p className="small-text">
          Use filters to narrow down the products that match your needs.
        </p>

        <FilterSelect
          label="Category"
          value={filters.category}
          onChange={(value) => updateFilter("category", value)}
          options={["All", "Running", "Casual", "Training"]}
        />

        <FilterSelect
          label="Brand"
          value={filters.brand}
          onChange={(value) => updateFilter("brand", value)}
          options={["All", "Nike", "Adidas", "New Balance", "Puma", "Asics"]}
        />

        <FilterSelect
          label="Color"
          value={filters.color}
          onChange={(value) => updateFilter("color", value)}
          options={["All", "Black", "White", "Blue", "Red", "Grey"]}
        />

        <FilterSelect
          label="Price"
          value={filters.price}
          onChange={(value) => updateFilter("price", value)}
          options={["All", "Under 100", "100 to 150", "Over 150"]}
        />

        <FilterSelect
          label="Size"
          value={filters.size}
          onChange={(value) => updateFilter("size", value)}
          options={["All", "7", "8", "9", "10", "11"]}
        />

        <FilterSelect
          label="Deal"
          value={filters.sale}
          onChange={(value) => updateFilter("sale", value)}
          options={["All", "On Sale", "Regular Price"]}
        />

        <button className="clear-btn" onClick={clearFilters}>
          Clear Filters
        </button>
      </aside>

      <section className="product-results">
        <div className="section-header">
          <div>
            <h1>Shop Sneakers</h1>
            <p>
              {filteredProducts.length} product(s) found based on your filters.
            </p>
          </div>
        </div>

    

        <div className="product-grid">
          {filteredProducts.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="product-image">
                  <img src={product.image} alt={product.name} />
              </div>
              {product.sale && <span className="sale-badge">Sale</span>}
              <h3>{product.name}</h3>
              <p className="product-meta">
                {product.brand} · {product.category} · {product.color}
              </p>
              <p>{product.description}</p>
              <p className="sizes">Sizes: {product.sizes.join(", ")}</p>
              <p className="rating">Rating: {product.rating} / 5</p>
              <div className="card-bottom">
                <strong>${product.price}</strong>
                <button onClick={() => addToCart(product)}>Add to Cart</button>
              </div>
            </article>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="empty-state">
            <h2>No products found</h2>
            <p>Try clearing filters or selecting a different size, color, or brand.</p>
          </div>
        )}
      </section>
    </main>
  );
}

function FilterSelect({ label, value, onChange, options }) {
  return (
    <label className="filter-group">
      <span>{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}

function CartPage({ cart, removeFromCart, cartTotal, setPage, setCheckoutStep }) {
  return (
    <main className="cart-page">
      <h1>Your Cart</h1>
      <p>Review your selected shoes before checkout.</p>

      {cart.length === 0 ? (
        <div className="empty-state">
          <h2>Your cart is empty</h2>
          <p>Browse our sneakers and add your favorite pair.</p>
          <button className="primary-btn" onClick={() => setPage("products")}>
            Continue Shopping
          </button>
        </div>
      ) : (
        <div className="cart-box">
          {cart.map((item, index) => (
            <div className="cart-item" key={index}>
              <div>
                <h3>{item.name}</h3>
                <p>{item.brand} · {item.category} · ${item.price}</p>
              </div>
              <button onClick={() => removeFromCart(index)}>Remove</button>
            </div>
          ))}

          <div className="cart-total">
            <h2>Total: ${cartTotal()}</h2>
            <button
              className="primary-btn"
              onClick={() => {
                setCheckoutStep(1);
                setPage("checkout");
              }}
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </main>
  );
}

function CheckoutPage({
  checkoutStep,
  setCheckoutStep,
  cart,
  cartTotal,
  setOrderCompleted,
  setPage
}) {
  function nextStep() {
    if (checkoutStep < 4) {
      setCheckoutStep(checkoutStep + 1);
    }
  }

  function completeOrder() {
    setOrderCompleted(true);
    setPage("confirmation");
  }

  return (
    <main className="checkout-page">
      <h1>Checkout</h1>
      <p>Follow the steps below to complete your order.</p>

      <div className="stepper">
        <Step number={1} label="Cart" checkoutStep={checkoutStep} />
        <Step number={2} label="Information" checkoutStep={checkoutStep} />
        <Step number={3} label="Payment" checkoutStep={checkoutStep} />
        <Step number={4} label="Confirmation" checkoutStep={checkoutStep} />
      </div>

      <div className="checkout-card">
        {checkoutStep === 1 && (
          <div>
            <h2>Step 1: Review Cart</h2>
            {cart.map((item, index) => (
              <p key={index}>
                {item.name} - ${item.price}
              </p>
            ))}
            <h3>Total: ${cartTotal()}</h3>
            <button className="primary-btn" onClick={nextStep}>
              Continue to Information
            </button>
          </div>
        )}

        {checkoutStep === 2 && (
          <form>
            <h2>Step 2: Personal Information</h2>
            <input required placeholder="Full Name" />
            <input required type="email" placeholder="Email Address" />
            <input required placeholder="Phone Number" />
            <input required placeholder="Street Address" />
            <input required placeholder="City" />
            <input required placeholder="Postal Code" />
            <button type="button" className="primary-btn" onClick={nextStep}>
              Continue to Payment
            </button>
          </form>
        )}

        {checkoutStep === 3 && (
          <form>
            <h2>Step 3: Payment Information</h2>
            <p className="small-text">
              This is a prototype. No real payment will be processed.
            </p>
            <input required placeholder="Cardholder Name" />
            <input required placeholder="Card Number" />
            <div className="two-columns">
              <input required placeholder="MM/YY" />
              <input required placeholder="CVV" />
            </div>
            <button type="button" className="primary-btn" onClick={nextStep}>
              Review Order
            </button>
          </form>
        )}

        {checkoutStep === 4 && (
          <div>
            <h2>Step 4: Confirm Order</h2>
            <p>Please confirm your order total.</p>
            <h3>Total: ${cartTotal()}</h3>
            <button className="primary-btn" onClick={completeOrder}>
              Place Order
            </button>
          </div>
        )}
      </div>
    </main>
  );
}

function Step({ number, label, checkoutStep }) {
  let className = "step";

  if (checkoutStep === number) {
    className = "step active";
  } else if (checkoutStep > number) {
    className = "step completed";
  }

  return (
    <div className={className}>
      <span>{checkoutStep > number ? "✓" : number}</span>
      <p>{label}</p>
    </div>
  );
}

function ConfirmationPage({ cartTotal, setPage, orderCompleted }) {
  return (
    <main className="confirmation-page">
      <div className="confirmation-box">
        <h1>Thank you for your order!</h1>
        <p>Your UrbanStep order has been received.</p>
        <p>Order number: US-2026-001</p>
        <h2>Total: ${cartTotal()}</h2>

        {orderCompleted && (
          <p className="success-message">
            A confirmation message would be sent to your email.
          </p>
        )}

        <button className="primary-btn" onClick={() => setPage("survey")}>
          Share Your Experience
        </button>
      </div>
    </main>
  );
}

function SurveyPage({ surveySubmitted, setSurveySubmitted }) {
  return (
    <main className="survey-page">
      <div className="survey-card">
        {!surveySubmitted ? (
          <>
            <h1>We would love to hear from you.</h1>
            <p>
              Your feedback helps us make UrbanStep better for every shopper.
            </p>

            <form>
              <label>
                How was your shopping experience?
                <select>
                  <option>Excellent</option>
                  <option>Good</option>
                  <option>Okay</option>
                  <option>Needs improvement</option>
                </select>
              </label>

              <label>
                What did you like?
                <textarea placeholder="Tell us what worked well..." />
              </label>

              <label>
                What could we improve?
                <textarea placeholder="Share one suggestion..." />
              </label>

              <label>
                Would you recommend UrbanStep to a friend?
                <select>
                  <option>Yes</option>
                  <option>Maybe</option>
                  <option>No</option>
                </select>
              </label>

              <button
                type="button"
                className="primary-btn"
                onClick={() => setSurveySubmitted(true)}
              >
                Submit Feedback
              </button>
            </form>
          </>
        ) : (
          <div className="confirmation-box">
            <h1>Thank you!</h1>
            <p>Your feedback helps us improve the shopping experience.</p>
          </div>
        )}
      </div>
    </main>
  );
}

export default App;