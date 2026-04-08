function sendAppointmentReminder(appointment) {
  return {
    success: true,
    message: `Reminder prepared for appointment ${appointment?._id || ""}`
  };
}

module.exports = sendAppointmentReminder;

