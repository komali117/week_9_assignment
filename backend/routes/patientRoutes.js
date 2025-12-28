const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const {
  createPatient,
  getPatients,
  updatePatient,
  deletePatient
} = require("../controllers/patientController");

router.use(authMiddleware);

router.post("/", createPatient);
router.get("/", getPatients);
router.put("/:id", updatePatient);
router.delete("/:id", deletePatient);

module.exports = router;
