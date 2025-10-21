import React, { useEffect, useState } from "react";
import { Offcanvas, Button } from "react-bootstrap";

/*
Props:
 - show, onHide
 - cartItems (array)
 - removeItem(id)
 - clearCart()
*/

const Cart = ({ show, onHide, cartItems, removeItem, clearCart }) => {
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const t = cartItems.reduce((s, it) => s + it.basePrice * (it.quantity || 1), 0);
    setTotal(t);
  }, [cartItems]);

  return (
    <Offcanvas show={show} onHide={onHide} placement="end">
      <Offcanvas.Header closeButton>
        <Offcanvas.Title>Cart ({cartItems.length})</Offcanvas.Title>
      </Offcanvas.Header>
      <Offcanvas.Body>
        {cartItems.length === 0 ? (
          <div className="small-muted">Your cart is empty.</div>
        ) : (
          <div>
            {cartItems.map((it) => (
              <div key={it.id} className="d-flex align-items-center mb-3">
                <img src={it.image} alt={it.title} style={{ width: 64, height: 64, objectFit: "cover", borderRadius: 6, marginRight: 12 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700 }}>{it.title}</div>
                  <div className="small-muted">Color: <span style={{ background: it.color, padding: "2px 8px", borderRadius: 4 }}></span> &nbsp; Size: {it.size}</div>
                  <div className="small-muted">Qty: {it.quantity} • ₹{it.basePrice * it.quantity}</div>
                </div>
                <Button variant="outline-danger" size="sm" onClick={() => removeItem(it.id)}>Remove</Button>
              </div>
            ))}
            <hr />
            <div className="d-flex justify-content-between align-items-center">
              <strong>Total:</strong>
              <div>₹{total}</div>
            </div>
            <div className="mt-3 d-flex gap-2">
              <Button variant="primary" onClick={() => alert("Checkout placeholder — integrate payment gateway later")}>Checkout</Button>
              <Button variant="outline-danger" onClick={clearCart}>Clear Cart</Button>
            </div>
          </div>
        )}
      </Offcanvas.Body>
    </Offcanvas>
  );
};

export default Cart;
