const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "BizPilot Backend is running!",
    status: "success"
  });
});

app.get("/api/dashboard", (req, res) => {
  res.json({
    revenue: 248560,
    sales: 1284,
    expenses: 86420,
    netProfit: 162140
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`BizPilot server running on port ${PORT}`);
});