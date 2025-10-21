import React, { useState, useEffect } from "react";
import { Container, Navbar, Button, Badge } from "react-bootstrap";
import productsData from "./data/products";
import ProductList from "./components/ProductList";
import ProductCustomizer from "./components/ProductCustomizer";
import Cart from "./components/Cart";
import pants from "./assets/pants.jpg";
import shirt from "./assets/shirt.jpg";
import shoes from "./assets/shoes.jpg";
import watch from "./assets/watch.jpg";
import wedding from "./assets/wedding.jpg";
import court from "./assets/court.jpg";

// Assign images to products
productsData[0].image = pants;
productsData[1].image = shirt;
productsData[2].image = shoes;
productsData[3].image = watch;
productsData[4].image = wedding;
productsData[5].image = court;


const STORAGE_KEY = "pc_cart_v1";

function App() {
  const [products] = useState(productsData);
  const [selected, setSelected] = useState(null);
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  // load cart from localStorage
  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) setCart(JSON.parse(raw));
  }, []);

  // persist cart
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  const handleSelect = (product) => setSelected(product);

  const handleAddToCart = (item) => {
    setCart((prev) => [item, ...prev]);
    setShowCart(true);
    alert("Added to cart!");
  };

  const handleRemove = (id) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  };

  const clearCart = () => {
    if (!window.confirm("Clear cart?")) return;
    setCart([]);
  };

  return (
    <>
      <Navbar className="app-header">
        <Container>
          <Navbar.Brand style={{ color: "#fff", fontWeight: 700   }}>Gentlemen’s Choice</Navbar.Brand>
          <div className="d-flex align-items-center gap-2">
            <Button variant="light" onClick={() => { setSelected(null); }}>Shop</Button>
            <Button variant="outline-light" onClick={() => setShowCart(true)}>
              Cart <Badge bg="danger" style={{ marginLeft: 6 }}>{cart.length}</Badge>
            </Button>
          </div>
        </Container>
      </Navbar>

      <Container style={{ marginTop: 18, marginBottom: 40 }}>
        {!selected ? (
          <>
            <div className="mb-3">
              <h2>Products</h2>
              <p className="small">“Discover Your Style ⭐
                Classic pieces for modern men.
                Confidence starts here.”</p>
            </div>
            <ProductList products={products} onSelect={handleSelect} />
          </>
        ) : (
          <ProductCustomizer product={selected} onAddToCart={handleAddToCart} onBack={() => setSelected(null)} />
        )}
      </Container>

      <Cart show={showCart} onHide={() => setShowCart(false)} cartItems={cart} removeItem={handleRemove} clearCart={clearCart} />
    </>
  );
}

export default App;
