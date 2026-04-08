const Prescription = require("../models/Prescription");

async function getPrescriptions(req, res) {
  const prescriptions = await Prescription.find();
  res.json(prescriptions);
}

async function createPrescription(req, res) {
  const prescription = await Prescription.create(req.body);
  res.status(201).json(prescription);
}

module.exports = { getPrescriptions, createPrescription };

