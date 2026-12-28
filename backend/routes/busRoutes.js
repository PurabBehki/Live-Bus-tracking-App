const express = require("express");
const router = express.Router();

const {
  createBus,
  getBuses,
  searchBus,
  updateBus,
  getBusById
} = require("../controllers/busController");

const {auth,driverOnly}=require("../middleware/auth");
router.post("/",auth,driverOnly,createBus);
router.get("/", getBuses);
router.get("/search", searchBus);
router.get("/:id", getBusById);
router.put("/:id",auth,driverOnly,updateBus);
module.exports = router;