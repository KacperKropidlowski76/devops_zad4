const express = require("express");
const os = require("os");

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;
const INSTANCE_ID = process.env.INSTANCE_ID || os.hostname();

let items = [];

app.get("/items", (req, res) => {
  res.json(items);
});

app.post("/items", (req, res) => {
  const item = {
    id: Date.now(),
    name: req.body.name
  };
  items.push(item);
  res.status(201).json(item);
});

app.get("/stats", (req, res) => {
  res.json({
    count: items.length,
    instance: INSTANCE_ID
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});