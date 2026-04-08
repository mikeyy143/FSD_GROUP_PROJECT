function calculateConsultationFee(doctor) {
  return doctor?.fee || 500;
}

module.exports = calculateConsultationFee;
