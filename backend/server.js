require("dotenv").config();

const express = require("express");
const cors = require("cors");

const db = require("./config/db");

const app = express();


app.use(cors());
app.use(express.json());


db.query("SELECT 1")
  .then(() => {
    console.log("✅ MySQL Connected");
  })
  .catch((err) => {
    console.error(err);
  });


  app.get("/", (req, res) => {
  res.send("GIS Backend Running");
});



const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

const complaintRoutes = require("./routes/complaintRoutes");

app.use(express.json());

app.use("/api/complaints", complaintRoutes);