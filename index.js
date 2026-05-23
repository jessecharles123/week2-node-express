require("dotenv").config();

const express = require("express");
const app = express();
const port = process.env.PORT;

app.use(express.json());

// Logs Every Request
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url} - ${new Date()}`);
  next();
});

// Get - Home
app.get("/", (req, res) => {
  res.send("My Week 2 API");
  next();
});

// Post User Name-JSON
app.post("/user", (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ error: "Name and email are required" });
  }

  res.json({ message: `Hello, ${name}!` });
});

// Get User ID
app.get("/user/:id", (req, res) => {
  const id = req.params.id;
  console.log(id);
  res.send(`User ${id} profile`);
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
