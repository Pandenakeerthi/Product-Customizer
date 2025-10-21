import React from "react";
import { Card, Button } from "react-bootstrap";
import "./ProductCard.css";


const ProductCard = ({ product, onSelect }) => {
  return (
    <Card className="h-100">
      <Card.Img variant="top" src={product.image} className="product-image" />
      <Card.Body>
        <Card.Title>{product.title}</Card.Title>
        <Card.Text className="small-muted">{product.description}</Card.Text>
        <div className="d-flex justify-content-between align-items-center mt-3">
          <strong>₹{product.price}</strong>
          <Button variant="outline-primary" onClick={() => onSelect(product)}>
            Customize
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
};

export default ProductCard;
