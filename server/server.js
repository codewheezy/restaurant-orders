// const express = require("express");
// const cors = require("cors");
import express from "express";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors());

let orders = [
  { id: 1, customer: "John Doe", items: ["Burger", "Fries"], totalPrice: 15, status: "Pending", timestamp: new Date().toISOString() },
  { id: 2, customer: "Jane Smith", items: ["Pizza"], totalPrice: 20, status: "Completed", timestamp: new Date().toISOString() },
  { id: 3, customer: "Alice Johnson", items: ["Pasta", "Salad"], totalPrice: 25, status: "Pending", timestamp: new Date().toISOString() },
  { id: 4, customer: "Bob Williams", items: ["Steak", "Mashed Potatoes"], totalPrice: 40, status: "Completed", timestamp: new Date().toISOString() },
  { id: 5, customer: "Charlie Brown", items: ["Sushi", "Miso Soup"], totalPrice: 30, status: "Pending", timestamp: new Date().toISOString() },
  { id: 6, customer: "David Wilson", items: ["Chicken Wings", "Coleslaw"], totalPrice: 18, status: "Completed", timestamp: new Date().toISOString() },
  { id: 7, customer: "Emma Davis", items: ["Veggie Burger", "Sweet Potato Fries"], totalPrice: 22, status: "Pending", timestamp: new Date().toISOString() },
  { id: 8, customer: "Frank Harris", items: ["Tacos", "Guacamole"], totalPrice: 27, status: "Completed", timestamp: new Date().toISOString() },
];

app.get("/api/orders", (req, res) => {
  res.json(orders);
});

app.patch("/api/orders/:id", (req, res) => {
  const order = orders.find((o) => o.id == req.params.id);
  if (order) {
    order.status = "Completed";
    res.json(order);
  } else {
    res.status(404).send("Order not found");
  }
});

app.listen(5000, () => console.log("Mock API running on http://localhost:5000"));
