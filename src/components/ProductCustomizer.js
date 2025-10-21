import React, { useState,  } from "react";
import { Card, Button, Form, Row, Col } from "react-bootstrap";
import { v4 as uuidv4 } from "uuid";
import "./ProductCustomizer.css";

/*
Props:
 - product (object)
 - onAddToCart(customizedItem)
 - onBack()
*/

const ProductCustomizer = ({ product, onAddToCart, onBack }) => {
  const [color, setColor] = useState(product.colors[0] || "#f5efefff");
  const [text, setText] = useState("");
  const [size, setSize] = useState("M");
  const [quantity, setQuantity] = useState(1);

  // preview styles
  const previewStyle = {
    backgroundColor: color,
    width: "100%",
    height: 240,
    borderRadius: 6,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: getContrastYIQ(color),
    fontWeight: 700,
    fontSize: 22,
    textTransform: "uppercase",
    padding: 12,
  };

  function getContrastYIQ(hexcolor){
    // returns black or white text based on bg color
    if (!hexcolor) return "#000";
    const c = hexcolor.substring(1); // strip #
    const rgb = parseInt(c, 16); // convert rrggbb to decimal
    const r = (rgb >> 16) & 0xff;
    const g = (rgb >> 8) & 0xff;
    const b = (rgb) & 0xff;
    const yiq = (r*299 + g*587 + b*114) / 1000;
    return yiq >= 128 ? "#000" : "#fff";
  }

  // create customized product object and send to cart
  const addToCart = () => {
    const item = {
      id: uuidv4(),
      productId: product.id,
      title: product.title,
      basePrice: product.price,
      color,
      text,
      size,
      quantity: Number(quantity),
      image: product.image,
    };
    onAddToCart(item);
  };

  return (
    <div>
      <Button variant="outline-dark" onClick={onBack}>&larr; Back to shop</Button>

      <Card className="mt-2">
        <Card.Body>
          <Row>
            <Col md={6}>
              <div style={{padding:8}}>
                <img src={product.image} alt={product.title} className="product-image mb-3" />
                <div className="custom-preview" style={previewStyle}>
                  {text || product.title}
                </div>
                <div className="small-muted mt-2">Preview (color & text)</div>
              </div>
            </Col>

            <Col md={6}>
              <h3>{product.title}</h3>
              <p className="small-muted">{product.description}</p>
              <h4>₹{product.price}</h4>

              <Form className="mt-3">
                <Form.Group className="mb-3">
                  <Form.Label>Choose Color</Form.Label>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    {product.colors.map((c) => (
                      <button
                        key={c}
                        type="button"
                        aria-label={`color-${c}`}
                        onClick={() => setColor(c)}
                        style={{
                          width: 36,
                          height: 36,
                          background: c,
                          borderRadius: 6,
                          border: c === color ? "3px solid #000" : "1px solid #ddd",
                          cursor: "pointer",
                        }}
                      />
                    ))}

                    {/* custom color input */}
                    <input
                      type="color"
                      value={color}
                      onChange={(e) => setColor(e.target.value)}
                      style={{ marginLeft: 6, width: 44, height: 36, borderRadius: 6, border: "none" }}
                    />
                  </div>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Custom Text</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Add text (e.g., name, short message)"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                  />
                  <div className="small-muted mt-1">Text preview will show above on the product.</div>
                </Form.Group>

                <Form.Group as={Row} className="mb-3">
                  <Form.Label column sm={3}>Size</Form.Label>
                  <Col sm={9}>
                    <Form.Select value={size} onChange={(e) => setSize(e.target.value)}>
                      <option>M</option>
                      <option>S</option>
                      <option>L</option>
                      <option>XL</option>
                    </Form.Select>
                  </Col>
                </Form.Group>

                <Form.Group as={Row} className="mb-3">
                  <Form.Label column sm={3}>Quantity</Form.Label>
                  <Col sm={9}>
                    <Form.Control type="number" min={1} value={quantity} onChange={(e) => setQuantity(e.target.value)} />
                  </Col>
                </Form.Group>

                <div className="d-flex gap-2">
                  <Button variant="success" onClick={addToCart}>Add to Cart</Button>
                  <Button variant="outline-secondary" onClick={() => { setText(""); setColor(product.colors[0]); setSize("M"); setQuantity(1); }}>Reset</Button>
                </div>
              </Form>
            </Col>
          </Row>
        </Card.Body>
      </Card>
    </div>
  );
};

export default ProductCustomizer;
