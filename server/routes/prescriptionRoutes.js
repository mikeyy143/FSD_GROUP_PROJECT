const express = require("express");
const {
  getPrescriptions,
  createPrescription
} = require("../controllers/prescriptionController");

const router = express.Router();

router.route("/").get(getPrescriptions).post(createPrescription);

module.exports = router;

