console.log("🔥 DEPLOY VERSION: 30-JUNE-2026");
require('dotenv').config();
const express = require("express");
const app = express();
const cors=require('cors');

const port = process.env.PORT || 4000;

app.use(cors({
 origin:process.env.FRONTEND_URL,
   methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));
app.use(express.json());


const router = require("./Routes/router");
app.use("/api/v1", router);

const ConnectDB = require("./Config/database");

app.get("/", (req, res) => {
  res.send("Employee app is running");
});

const startServer = async () => {
  await ConnectDB();

  app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
  });
};

startServer();
