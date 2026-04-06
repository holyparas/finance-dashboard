require("dotenv").config();
const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

const userRoutes = require("./routes/user.routes");
const authRoutes = require("./routes/auth.routes");
const recordRoutes = require("./routes/record.routes");

app.use("/api/users", userRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/records", recordRoutes);

app.listen(PORT, (err) => {
  if (err) throw new Error(err);

  console.log("Server is running on port ", PORT);
});
