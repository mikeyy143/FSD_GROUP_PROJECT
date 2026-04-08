const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    message: {
      type: String,
      required: true
    },
    status: {
      type: String,
      enum: ["Unread", "Read"],
      default: "Unread"
    },
    type: {
      type: String,
      enum: ["Reminder", "Confirmation"],
      default: "Confirmation"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Notification", notificationSchema);

