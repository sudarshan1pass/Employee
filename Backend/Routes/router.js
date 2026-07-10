const express = require("express");
const {
  CreateEmp,
  getAllEmp,
  getAllEmpById,
  updateEmp,
  deleteEmp,
} = require("../Controllers/CreateEmp");

const route = express.Router();

route.post("/createEmp", CreateEmp);
route.get("/getallemp", getAllEmp);
route.get("/getallempbyid/:id", getAllEmpById);
route.put("/updateemp/:id", updateEmp);
route.delete("/deleteemp/:id", deleteEmp);

module.exports = route;
