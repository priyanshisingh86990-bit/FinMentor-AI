const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

app.post("/generate-plan", (req, res) => {
  const { income, expenses } = req.body;

  const savings = income - expenses;
  const sip = Math.floor(savings * 0.4);

  res.json({
    savings,
    sip,
    score: 72
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
