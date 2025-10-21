import React from "react";
import { Row, Col } from "react-bootstrap";
import ProductCard from "./ProductCard";

const ProductList = ({ products, onSelect }) => {
  return (
    <Row xs={1} md={2} lg={3} className="g-3">
      {products.map((p) => (
        <Col key={p.id}>
          <ProductCard product={p} onSelect={onSelect} />
        </Col>
      ))}
    </Row>
  );
};

export default ProductList;
