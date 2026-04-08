const Appointment = require("../models/Appointment");
const Notification = require("../models/Notification");
const checkDoctorAvailability = require("../utils/checkDoctorAvailability");

async function getAppointments(req, res) {
  const appointments = await Appointment.find()
    .populate("patientId", "name email")
    .populate("doctorId", "name specialization");

  res.json(appointments);
}

async function createAppointment(req, res) {
  const available = await checkDoctorAvailability(
    req.body.doctorId,
    req.body.appointmentDate,
    req.body.appointmentTime
  );

  if (!available) {
    return res.status(400).json({ message: "Selected slot is not available" });
  }

  const appointment = await Appointment.create(req.body);

  await Notification.create({
    userId: req.body.patientId,
    message: "Your appointment has been booked successfully.",
    type: "Confirmation"
  });

  res.status(201).json(appointment);
}

module.exports = { getAppointments, createAppointment };

