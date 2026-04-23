const express = require("express");
const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
  res.send("Welcome to Homework API");
});

app.get("/intro", (req, res) => {
    res.send("My name is Jun Hao, I am turning 21 years old");
});

app.get("/name", (req, res) => {
    res.send("Kong Jun Hao");
});

app.get("/hobbies", (req, res) => {
    res.send("Gaming, Martial Arts, Sleeping");
});

app.get("/food", (req, res) => {
    res.send("Rice, Toast, BBQ");
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});