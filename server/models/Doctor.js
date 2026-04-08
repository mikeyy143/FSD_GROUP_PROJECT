const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    specialization: { type: String, required: true },
    experience: { type: Number, default: 0 },
    hospital: { type: String, required: true },
    fee: { type: Number, default: 0 },
    availableSlots: [{ type: String }],
    isApproved: { type: Boolean, default: false }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Doctor", doctorSchema);

