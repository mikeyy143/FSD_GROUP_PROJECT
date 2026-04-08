const Doctor = require("../models/Doctor");
const Appointment = require("../models/Appointment");
const User = require("../models/User");
const Hospital = require("../models/Hospital");

async function getAdminDashboard(req, res) {
  const [users, doctors, appointments, hospitals] = await Promise.all([
    User.countDocuments(),
    Doctor.countDocuments(),
    Appointment.countDocuments(),
    Hospital.countDocuments()
  ]);

  res.json({
    users,
    doctors,
    appointments,
    hospitals
  });
}

module.exports = { getAdminDashboard };

