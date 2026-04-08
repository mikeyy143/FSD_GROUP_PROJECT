const Appointment = require("../models/Appointment");

async function checkDoctorAvailability(doctorId, appointmentDate, appointmentTime) {
  const existingAppointment = await Appointment.findOne({
    doctorId,
    appointmentDate,
    appointmentTime,
    status: { $ne: "Cancelled" }
  });

  return !existingAppointment;
}

module.exports = checkDoctorAvailability;

