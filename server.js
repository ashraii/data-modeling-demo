require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const demoRoutes = require("./routes/demo.route");
const app = express();
app.use(express.json());

connectDB();

app.use("/api", demoRoutes);
app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
