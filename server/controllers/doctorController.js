const Doctor = require("../models/Doctor");

async function getDoctors(req, res) {
  const doctors = await Doctor.find();
  res.json(doctors);
}

async function getDoctorById(req, res) {
  const doctor = await Doctor.findById(req.params.id);

  if (!doctor) {
    return res.status(404).json({ message: "Doctor not found" });
  }

  res.json(doctor);
}

async function createDoctor(req, res) {
  const doctor = await Doctor.create(req.body);
  res.status(201).json(doctor);
}

module.exports = { getDoctors, getDoctorById, createDoctor };

