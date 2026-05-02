import express from "express";

const app = express();
app.use(express.json());

const users = {};

app.post("/register", (req, res) => {
  users[req.body.name] = req.body.password;
  res.send("Registered");
});

app.post("/login", (req, res) => {
  if (users[req.body.name] === req.body.password) {
    res.send("Login OK");
  } else {
    res.send("Login failed");
  }
});

app.listen(3000, () => {
  console.log("Server on port 3000");
});