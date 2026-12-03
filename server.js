const express = require("express");
const app = express();
app.use(express.json());

const restaurants = [
<<<<<<< HEAD
  { id: 1, name: "Spice___", city: "Bengaluru" },
=======
  { id: 1, name: "Spice Route", city: "Bengaluru" },
>>>>>>> 75213d1 (added files)
  { id: 2, name: "Pizza Corner", city: "Mysuru" }
];

app.get("/restaurants", (req, res) => res.json(restaurants));
app.get("/health", (req, res) => res.send("OK"));

app.listen(3000, () => console.log("FoodDash on port 3000"));
